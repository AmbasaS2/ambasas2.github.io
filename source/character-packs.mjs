// Generate portable per-character archives from the same source used by the profile.
// No duplicate card copies or previews, and no changes to the imported JSON.
import fs from 'node:fs';
import path from 'node:path';
import {deflateRawSync} from 'node:zlib';
import sharp from 'sharp';
const table=Uint32Array.from({length:256},(_,i)=>{
 for(let bit=0;bit<8;bit++)i=(i>>>1)^((i&1)?0xedb88320:0);
 return i>>>0;
});
function crc32(bytes){
 let crc=0xffffffff;
 for(const byte of bytes)crc=(crc>>>8)^table[(crc^byte)&255];
 return (crc^0xffffffff)>>>0;
}
export function makeZip(files){
 const chunks=[],directory=[];let offset=0;
 for(const [filename,bytes] of files){
  const name=Buffer.from(filename,'utf8'),compressed=filename.endsWith('.png')?bytes:deflateRawSync(bytes,{level:6});
  const method=compressed.length<bytes.length?8:0,payload=method===8?compressed:bytes,crc=crc32(bytes);
  const h=Buffer.alloc(30),c=Buffer.alloc(46);
  h.writeUInt32LE(0x04034b50);h.writeUInt16LE(20,4);h.writeUInt16LE(0x800,6);h.writeUInt16LE(method,8);h.writeUInt16LE(33,12);
  h.writeUInt32LE(crc,14);h.writeUInt32LE(payload.length,18);h.writeUInt32LE(bytes.length,22);h.writeUInt16LE(name.length,26);
  c.writeUInt32LE(0x02014b50);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt16LE(0x800,8);c.writeUInt16LE(method,10);c.writeUInt16LE(33,14);
  c.writeUInt32LE(crc,16);c.writeUInt32LE(payload.length,20);c.writeUInt32LE(bytes.length,24);c.writeUInt16LE(name.length,28);c.writeUInt32LE(offset,42);
  chunks.push(h,name,payload);directory.push(c,name);offset+=h.length+name.length+payload.length;
 }
 const end=Buffer.alloc(22),dir=Buffer.concat(directory);
 end.writeUInt32LE(0x06054b50);end.writeUInt16LE(files.length,8);end.writeUInt16LE(files.length,10);end.writeUInt32LE(dir.length,12);end.writeUInt32LE(offset,16);
 return Buffer.concat([...chunks,dir,end]);
}
// Keep WebP sources and previews in Git; generate full-resolution PNG downloads only at build time.
export async function writeCharacterPacks(root,entries){
 const assets=path.join(root,'site','assets','characters','harry-potter');
 const downloads=path.join(assets,'downloads'),packs=path.join(assets,'packs');
 fs.mkdirSync(downloads,{recursive:true});
 fs.mkdirSync(packs,{recursive:true});
 const images=new Map();
 for(const e of entries)for(const im of e.images){
  if(!/^[a-z0-9-]+\.webp$/.test(im.file))throw Error('Invalid image filename '+im.file);
  images.set(im.file,im);
 }
 const pngName=f=>f.replace(/\.webp$/,'.png');
 const ordered=[...images.values()];
 // Bound conversion concurrency so large photos do not exhaust memory during CI.
 for(let i=0;i<ordered.length;i+=4)await Promise.all(ordered.slice(i,i+4).map(async im=>{
  const info=await sharp(path.join(assets,im.file)).png({compressionLevel:6,adaptiveFiltering:true}).toFile(path.join(downloads,pngName(im.file)));
  if(info.format!=='png'||info.width!==im.width||info.height!==im.height)throw Error('PNG dimensions differ: '+im.file);
 }));
 const activeImages=new Set(ordered.map(im=>pngName(im.file)));
 for(const old of fs.readdirSync(downloads))if(old.endsWith('.png')&&!activeImages.has(old))fs.unlinkSync(path.join(downloads,old));
 const active=new Set();
 for(const e of entries){
  if(!e.release)continue;
  const filename=e.release+'.zip';
  const jsonname=e.release+'.json',bytes=fs.readFileSync(path.join(root,'source','character-cards',jsonname));
  const files=[[jsonname,bytes],...e.images.map((img,i)=>[e.release+'_'+String(i+1).padStart(2,'0')+'.png',fs.readFileSync(path.join(downloads,pngName(img.file)))])];
  fs.writeFileSync(path.join(packs,filename),makeZip(files));active.add(filename);
 }
 for(const old of fs.readdirSync(packs))if(old.endsWith('.zip')&&!active.has(old))fs.unlinkSync(path.join(packs,old));
 console.log('Generated '+activeImages.size+' full-resolution PNG downloads and '+active.size+' character archives.');
}
