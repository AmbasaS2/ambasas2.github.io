"""Build an isolated preview with the original iRiver CSS and the native ST stylesheet.
Source versions are pinned to the screenshot-era ST commit and current iRiver v2.1.1 maintenance revision.
No SillyTavern server, runtime, credentials, or private content are used.
"""
import concurrent.futures, json, pathlib, urllib.request, urllib.parse, time, re, base64
out=pathlib.Path("public/assets/iriver-native")
out.mkdir(parents=True, exist_ok=True)
ST="https://raw.githubusercontent.com/SillyTavern/SillyTavern/4ed13724115cd156200cf0ea9249828c5c0ed21f/"
IR="https://raw.githubusercontent.com/AmbasaS2/iriver-theme/8c6b5c8780889d3f258080a1ad8df074e9f9e4a2/"
TABS="https://raw.githubusercontent.com/AmbasaS2/sloth-chat-completion-tabs/main/"
def download(url):
    for n in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"Ambasa-Docs/1.0"}),timeout=40) as r:
                data=r.read()
            if not data: raise ValueError("Empty download "+url)
            return data
        except Exception:
            if n==2: raise
            time.sleep(2**n)
def save(rel, data):
    p=out/rel
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_bytes(data)
def native(rel):
    data=download(ST+"public/"+rel)
    if rel=="style.css":
        # Adjust asset URLs for the isolated subdirectory, not the visual rules.
        data=data.replace(b"url('/img/",b"url('img/").replace(b"url('/favicon.ico')",b"url('favicon.ico')")
    save(rel,data)
    return rel
style=download(ST+"public/style.css")
imports=re.findall(r'@import\s+url\((css/[^)]+)\)',style.decode())
files=set(imports+["css/fontawesome.min.css","css/solid.min.css","css/mobile-styles.css","css/st-tailwind.css","css/world-info.css","css/extensions-panel.css","css/toggle-dependent.css","css/select2-overrides.css","css/select2.min.css","css/rm-groups.css","css/group-avatars.css","scripts/extensions/quick-reply/style.css","webfonts/fa-solid-900.woff2","img/down-arrow.svg","img/times-circle.svg","favicon.ico"])
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
    list(pool.map(native,sorted(files)))
save("style.css",style.replace(b"url('/img/",b"url('img/").replace(b"url('/favicon.ico')",b"url('favicon.ico')"))
save("ST-LICENSE.txt",download(ST+"LICENSE"))
save("iRiver-LICENSE.txt",download(IR+"LICENSE"))
# The theme preview uses the host's original tab selectors.
tabs_css = download(TABS+"style.css")
assert b".sloth_tabs-buttons" in tabs_css
save("chat-completion-tabs.css",tabs_css.replace(b".sloth_tabs-", b".openai-tab-"))
save("ChatCompletionTabs-LICENSE.txt",download(TABS+"LICENSE"))
palettes=[("Plum_Milk","light"),("Blueberry_Cheesecake","light"),("Fig_Campagne","light"),("Finder_Blue","light"),("Fog_Gray","light"),("Pistachio_Cherry","light"),("Redbean_Cream","light"),("Milk","light"),("Ink","dark"),("Riddle_Diary","dark"),("Gryffindor_Dark","dark"),("Slytherin_Dark","dark"),("Ravenclaw_Dark","dark"),("Hufflepuff_Dark","dark")]
def theme(item):
    key,mode,variant=item
    filename="iRiver_"+key+"_"+variant+".json"
    data=download(IR+"themes/"+mode+"/"+filename)
    j=json.loads(data)
    key={"Milk":"Light","Ink":"Dark"}.get(key,key)
    filename="iRiver_"+key+"_"+variant+".json"
    css=j["custom_css"]
    assert "::picker(select)" in css and "--iriver-highlight" in css
    assert "--iriver-scroll-gauge: 6px;" in css, "Stale iRiver scrollbar width"
    assert "background-color: var(--SmartThemeUnderlineColor);\n    background-clip: border-box;\n    border: 0;" in css, "Missing Moving UI scrollbar clipping fix"
    assert "character_filter_required" in css and "character_filter_excluded" in css and "#customize_additional_parameters.menu_button.menu_button_icon.additional_parameters_active" in css, "Stale 1.20.1 iRiver compatibility CSS"
    assert "--iriver-status" in css and ".toast-progress { display: none; }" in css
    icon, separator, label = j["name"].partition(" iRiver ")
    assert icon and separator and " " not in icon
    assert label == key.replace("_", " ")+(" Default" if variant=="Default_Dialogue" else " Highlighter")
    assert "iRiver Theme v2.1.1" in css and ".mes_text q" in css
    assert j["timer_enabled"] and j["timestamps_enabled"]
    assert "/* Quick Reply: compact native controls" in css and "/* Native lorebook long-press controls:" in css
    assert not re.search(r"@import|url\s*\(",css,re.I), "Unexpected external CSS reference"
    save("themes/"+key+"_"+variant+".css",css.encode())
    # Serve the exact upstream JSON on the guide origin so HTML download works.
    save("themes/"+filename,data)
    return key, icon
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
    result=list(pool.map(theme,[(key,mode,v) for key,mode in palettes for v in ("Default_Dialogue","Highlighter")]))
icons = dict(result)
assert icons["Light"] == icons["Dark"] == "🎧"
assert len(icons) == 14 and len(set(icons.values())) == 13 and all(icons[k] == v for k,v in result)
save("palette-icons.js", ("window.iRiverIcons="+json.dumps(icons,ensure_ascii=False)+";").encode())
print("Native preview assets: "+str(len(files)+1)+" ST files, "+str(len(result))+" original iRiver stylesheets.")

# Decorative themes: use the exact published v1.0 JSON, including embedded art.
def check_nacre_buttons(css):
    icons = set()
    for role in ("menu", "extensions", "send"):
        match = re.search(r'--composer-object-'+role+r':\s*url\("data:image/webp;base64,([^"]+)"\)', css)
        assert match, "Missing nacre inlay: " + role
        data = base64.b64decode(match[1], validate=True)
        assert data[:4] == b"RIFF" and data[8:12] == b"WEBP" and len(data) == 8 + int.from_bytes(data[4:8], "little")
        icons.add(data)
    assert len(icons) == 3, "Expected distinct fan, blossom and butterfly"

for name,slug,revision,file_name,expected_name in [("Nacre","nacre-theme","5c4519d42677dc2b9be229948e4d5d8a834549cf","Nacre","🦋 Nacre 나비자개 흑자개"),("Vitrail","vitrail-theme","ba4d9defa4b481fe47ac2c662e04278fe88a8096","Vitrail-Blur","💠 Vitrail 유리정원 아이리스 Blur"),("Vitrail","vitrail-theme","ba4d9defa4b481fe47ac2c662e04278fe88a8096","Vitrail-Clear","💠 Vitrail 유리정원 아이리스 Clear")]:
    data=download("https://raw.githubusercontent.com/AmbasaS2/"+slug+"/"+revision+"/"+file_name+".json")
    j=json.loads(data)
    assert j["name"] == expected_name and name+" v1.0" in j["custom_css"]
    assert "iriver" not in j["custom_css"].lower(), "Decorative theme namespace must be independent"
    assert re.search(r"--(?:nacre|vitrail)-scroll-gauge:\s*6px", j["custom_css"]), "Stale decorative scrollbar width"
    assert "character_filter_required" in j["custom_css"] and "character_filter_excluded" in j["custom_css"], "Stale 1.20.1 decorative compatibility CSS"
    assert "Native deletion and danger states must take precedence" in j["custom_css"], "Missing native deletion state fix"
    assert "#dialogue_del_mes #dialogue_del_mes_ok.menu_button" in j["custom_css"], "Missing high-specificity destructive control fix"
    assert ".drawer-icon.openIcon { transform: scale(1.2);" in j["custom_css"] and "transition-property:none" not in "".join(j["custom_css"].split()).split("#top-settings-holder>.drawer>.drawer-content{")[-1].split("}")[0], "Expected native drawer motion and active icon scale"
    # CSS escaped newlines preserve the URL bytes and avoid giant text-editor lines.
    css = j["custom_css"].replace("\\" + "\n", "")
    assert max(map(len, j["custom_css"].splitlines())) < 2048, "Oversized CSS editor line"
    assert "#user-settings-block #customCSS { white-space: pre !important;" in css, "Missing CSS editor layout guard"
    composer = css.rsplit("/* v1.0 — selected A finish: final sculpted composer objects.", 1)
    assert len(composer) == 2, "Missing final composer section"
    assert "padding:3px 8px 8px;" in composer[1], "Native composer spacing missing"
    assert f"flex-basis:calc(100% - var(--{name.lower()}-send-control-size) - 5px)" not in composer[1], "Unexpected composer width override"
    assert all("--composer-object-"+role+":" in composer[1] for role in ("menu","extensions","send"))
    assert "--composer-surround:" in composer[1], "Missing surrounding ornamental art"
    assert "center bottom 1px / 168px 6px repeat-x" in composer[1], "Bottom inlay must fit existing padding"
    assert "center top / 168px 2px repeat-x" in composer[1], "Top rim must fit existing padding"
    assert "left center / 6px 168px repeat-y" in composer[1] and "right center / 6px 168px repeat-y" in composer[1], "Side inlays must stay within existing padding"
    assert "--composer-material:" in composer[1], "Missing dedicated material backing"
    assert "right 9px top 3px" not in composer[1], "No upper toolbar ornament"
    assert "border-radius:"+("5px" if name=="Nacre" else "6px")+" !important;" in composer[1], "Composer corner radius"
    assert j["border_color"].endswith(",0.39)"), "Repeated UI outlines must remain subdued"
    if name == "Vitrail":
        assert "background:linear-gradient(145deg,#faf7f2,#eee7f3 58%,#f5edf3)" not in css, "AI panel must use common glass buttons"
        assert "/* Pearl glass commands:" in css, "Missing pearl glass command material"
        assert "var(--decor-pearl) center / 184px 94px repeat #e9e9dc" in css, "Missing soft pearl command surface"
        commands = css.split("/* Pearl glass commands:", 1)[1].split("body :is(#top-settings-holder .drawer-content,#user-settings-block,#left-nav-panel,#right-nav-panel,#WorldInfo,#PersonaManagement,dialog.popup,#character_popup,#options,#extensionsMenu)", 1)[0]
        assert "border:1px solid transparent !important;border-block-end-color:#b39a7033" in commands, "Commands must not have an enclosing stroke"
        assert "border-radius:3px 9px 3px 9px !important;" in commands, "Missing asymmetric inlaid shape"
        enabled_prompt = css.split("body #completion_prompt_manager #completion_prompt_manager_list li.completion_prompt_manager_prompt:not(.completion_prompt_manager_prompt_disabled) {", 1)[1].split("}", 1)[0]
        command_face = re.search(r"background:([^;]+);", commands).group(1)
        assert "background:"+command_face+";" in enabled_prompt, "Enabled prompts must use the existing pearl command finish"
        assert "border-block-end-color:#b39a7033" in enabled_prompt, "Enabled prompt seam must remain subdued"
        compact_wi = css.split("#WorldInfo #WIMultiSelector + .range-block .inline-drawer-header {", 1)[1].split("}", 1)[0]
        assert "background: transparent;" in compact_wi and "border: 0;" in compact_wi, "Compact lorebook activation heading must remain undecorated"
        assert css.count("#WIMultiSelector + .range-block .inline-drawer-header, .mes_text *") == 1, "The single shared floral-heading rule must exclude compact lorebook headings"
        assert "background-color:var(--glass-field) !important;" in css and "--glass-field:#fffdf5;" in css, "Missing common native glass field"
        assert "#rm_api_block > .wide100p > .flex-container > h3," in css and "#WorldInfo > .flex-container > h3," in css, "Missing native panel title structure"
        assert "/* Flat glass fields with an antique-gold lead line; keep the native select arrow. */" not in css, "Redundant user-only field skin"
        assert "#WorldInfo .select2-selection--single,\n#WorldInfo .select2-selection--multiple {\n    border-radius: var(--vitrail-radius)" not in css, "Obsolete lorebook capsule style"
        assert "background:#e8dfed !important;" not in css, "Unexpected solid lilac command face"
        parameter_row = css.split("body #left-nav-panel #range_block_openai > .range-block {", 1)[1].split("}", 1)[0]
        assert "background:transparent;" in parameter_row and "border-radius:0;" in parameter_row, "Parameter rows must remain open, not colored cards"
        assert "#range_block_openai > .range-block:has(> .toggle-description)" not in css, "Obsolete toggle callout override"
        assert "/* Text commands are glass tabs; icon-only commands retain their bare glyph." not in css, "Competing user-settings button skin"
        assert "/* Icon-only controls do not sit inside glossy rectangular keycaps." not in css, "Competing transparent action-button skin"
    if name == "Nacre":
        check_nacre_buttons(composer[1])
    save("themes/"+file_name+".json",data)
    if file_name == "Vitrail-Blur":
        save("themes/Vitrail.json",data)

# The light inlays and winter garden share the preview host with the originals.
for slug, revision, files in [
    ("nacre-theme","5c4519d42677dc2b9be229948e4d5d8a834549cf",{
        "Nacre-Pearl":"🦋 Nacre 나비자개 백자개",
        "Nacre-Silver":"🦋 Nacre 나비자개 은백"}),
    ("vitrail-theme","ba4d9defa4b481fe47ac2c662e04278fe88a8096",{
        "Vitrail-Dark-Blur":"💠 Vitrail 유리정원 히아신스 Blur",
        "Vitrail-Dark-Clear":"💠 Vitrail 유리정원 히아신스 Clear"})]:
    for key, label in files.items():
        data=download(f"https://raw.githubusercontent.com/AmbasaS2/{slug}/{revision}/{key}.json")
        theme=json.loads(data)
        css=theme["custom_css"]
        assert theme["name"]==label and "iriver" not in css.lower()
        assert re.search(r"--(?:nacre|vitrail)-scroll-gauge:\s*6px", css), "Stale decorative scrollbar width"
        assert max(map(len,css.splitlines()))<2048 and "@import" not in css
        assert all(token in css for token in ["--decor-wallpaper:", "--decor-wallpaper-mobile:", "#dialogue_del_mes #dialogue_del_mes_ok.menu_button", "#chat .mes .swipes-counter", "--composer-object-send:" if key.startswith("Nacre") else "--decor-composer-icon:var(--vitrail-illustration-sheet)"])
        if key.startswith("Nacre"):
            check_nacre_buttons(css.replace(chr(92) + "\n", ""))
        save("themes/"+key+".json",data)

# Share the exact inlay and winter artwork with the surrounding guide.
# The browser requests only the selected finish and viewport.
for key in ["Nacre-Pearl","Nacre-Silver","Vitrail-Dark-Blur","Vitrail-Dark-Clear","Vitrail-Clear"]:
    theme=json.loads((out/"themes"/(key+".json")).read_bytes())
    css=theme["custom_css"].replace("\\"+"\n","")
    for field in ("wallpaper","wallpaper-mobile","corner-tl","corner-br","divider"):
        if key=="Vitrail-Clear" and "wallpaper" not in field:
            continue
        prop=field.replace("corner-","flower-")
        match=re.search(r'--decor-'+prop+r':\s*url\("data:image/([^,]+),([^"]+)"\)',css)
        assert match,(key,field)
        mime,payload=match.groups()
        svg=key=="Vitrail-Clear" and field=="wallpaper-mobile"
        assert mime==("svg+xml" if svg else "webp;base64"), (key,field,mime)
        data=urllib.parse.unquote_to_bytes(payload) if svg else base64.b64decode(payload,validate=True)
        art=out.parent/"site-art"
        art.mkdir(exist_ok=True)
        (art/(key+"-"+field+(".svg" if svg else ".webp"))).write_bytes(data)

    # Export guide chrome from the same artwork as the selected preview.
    if key == "Vitrail-Dark-Blur":
        for field, prop, ext in [("tools","vitrail-illustration-sheet","webp"),("rim","composer-surround-rim","svg")]:
            match = re.search(r'--'+prop+r':\s*url\("data:image/([^,]+),([^"]+)"\)', css)
            assert match and match[1] == ("svg+xml;base64" if ext == "svg" else "webp;base64")
            (art / ("Vitrail-Dark-"+field+"."+ext)).write_bytes(base64.b64decode(match[2], validate=True))
    if key in ("Nacre-Pearl","Nacre-Silver"):
        for field, prop in {
            "emblem": "composer-object-send", "home": "composer-object-extensions",
            "menu": "composer-object-menu", "rim": "composer-surround-rim",
            "search": "decor-nav0", "language": "decor-nav1", "font": "decor-nav2",
        }.items():
            ext = "svg" if field == "rim" else "webp"
            match = re.search(r'--'+prop+r':\s*url\("data:image/([^,]+),([^"]+)"\)', css)
            assert match and match[1] == ("svg+xml;base64" if ext == "svg" else "webp;base64"), field
            (art / (key+"-"+field+"."+ext)).write_bytes(base64.b64decode(match[2], validate=True))

        # Fade the lacquer backing at the inner edge of each light reading panel.
        for corner,w,h,origin in (("tl",115,75,"0%"),("br",95,72,"100%")):
            base = art / (key+"-corner-"+corner)
            image = base64.b64encode(base.with_suffix(".webp").read_bytes()).decode()
            base.with_suffix(".svg").write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">
<defs><radialGradient id="fade" cx="{origin}" cy="{origin}" r="98%">
<stop offset=".24" stop-color="white"/><stop offset=".55" stop-color="white" stop-opacity=".28"/>
<stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
<mask id="m"><rect width="100%" height="100%" fill="url(#fade)"/></mask></defs>
<image width="{w}" height="{h}" mask="url(#m)" href="data:image/webp;base64,{image}"/></svg>''')
        # Keep the round blossom centered even when the rule changes width.
        flower = base64.b64encode((art / (key+"-divider.webp")).read_bytes()).decode()
        (art / (key+"-divider.svg")).write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<defs><linearGradient id="line"><stop stop-color="#b6a4a0" stop-opacity="0"/><stop offset=".35" stop-color="#ad9d97"/>
<stop offset=".5" stop-color="#c5baba" stop-opacity="0"/><stop offset=".65" stop-color="#ad9d97"/>
<stop offset="1" stop-color="#b6a4a0" stop-opacity="0"/></linearGradient></defs>
<rect width="100%" height="1" y="48%" fill="url(#line)"/>
<image width="100%" height="100%" preserveAspectRatio="xMidYMid meet" href="data:image/webp;base64,{flower}"/></svg>''')

nacre_css = json.loads((out/"themes/Nacre.json").read_bytes())["custom_css"].replace(chr(92)+chr(10),"")
flower = re.search(r'--composer-object-extensions:\s*url\("data:image/webp;base64,([^"]+)"\)', nacre_css)
assert flower
(out.parent/"site-art/nacre-blossom.webp").write_bytes(base64.b64decode(flower[1],validate=True))
