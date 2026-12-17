import {uiHtml} from './ui-language.js?v=reader-typography1';
// Native settings markup, extracted from the pinned upstream createAIBar and createQuickTranslationOptions.
export const settingsMarkup=()=>`
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b class="slb-extension-title"><i class="fa-solid fa-otter" aria-hidden="true"></i>&nbsp;&nbsp;${uiHtml("로어북 매니저")}</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content" style="display: none;">
                <details class="slb-settings-card slb-translation-settings" open>
                    <summary><span><i class="fa-solid fa-language" aria-hidden="true"></i> ${uiHtml("번역 설정")}</span><small>${uiHtml("방식 · 지시문")}</small></summary>
                    <div class="slb-settings-card-body">
                        <section class="slb-settings-group slb-settings-group-help" data-settings-group="translation-basic"><div class="slb-settings-group-heading"><i class="fa-solid fa-language" aria-hidden="true"></i><strong>${uiHtml("번역 설정")}</strong></div><button type="button" class="slb-settings-info" aria-label="${uiHtml("번역 설정")}: ${uiHtml("도움말")}" data-slb-help="${uiHtml("새 번역에 적용되며 기존 번역의 저장 언어는 유지됩니다.")}&#10;${uiHtml("언어 배지로 방향을 전환하고, 언어 변경으로 설정한 언어를 적용할 수 있습니다.")}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><div class="slb-settings-group-body">
                        <div class="slb-language-settings">
                            <label class="slb-field"><small>${uiHtml("원문 언어")}</small><select id="slb-source-language" class="text_pole"></select></label>
                            <label class="slb-field"><small>${uiHtml("번역 언어")}</small><select id="slb-target-language" class="text_pole"></select></label>
                            <div id="slb-source-custom" class="slb-language-custom" hidden>
                                <label class="slb-field"><small>${uiHtml("언어 이름")}</small><input id="slb-source-custom-name" class="text_pole" maxlength="80"></label>
                                <label class="slb-field"><small>${uiHtml("언어 코드 (선택)")}</small><input id="slb-source-custom-code" class="text_pole" maxlength="35" placeholder="en"></label>
                            </div>
                            <div id="slb-target-custom" class="slb-language-custom" hidden>
                                <label class="slb-field"><small>${uiHtml("언어 이름")}</small><input id="slb-target-custom-name" class="text_pole" maxlength="80"></label>
                                <label class="slb-field"><small>${uiHtml("언어 코드 (선택)")}</small><input id="slb-target-custom-code" class="text_pole" maxlength="35" placeholder="ja"></label>
                            </div>
                        </div>
                        <div class="slb-ai-fields">
                    <label class="slb-field slb-provider-field"><small>${uiHtml("번역 방식")}</small><select id="slb-provider" class="text_pole">
                        <option value="profile">${uiHtml("AI 전용 연결 프로필")}</option>
                        <option value="google">${uiHtml("구글 번역 (무료)")}</option>
                    </select></label>
                    <label class="slb-field slb-profile-field"><small>${uiHtml("AI 전용 연결 프로필")}</small><select id="slb-profile" class="text_pole"></select></label>
                    <label class="slb-field slb-output-tokens-field" title="${uiHtml("AI 번역·AI 수정·번역본의 원문 반영에 적용됩니다.")}"><small>${uiHtml("AI 출력 토큰")}</small><input id="slb-output-tokens" class="text_pole" type="number" min="512" max="65536" step="512" inputmode="numeric"></label>
                    <button type="button" id="slb-test-profile" class="menu_button"><i class="fa-solid fa-plug-circle-check"></i> ${uiHtml("연결 테스트")}</button>
                </div>
                <small id="slb-ai-status" role="status"></small>
                </div></section>
                <section class="slb-settings-group slb-settings-group-help" data-settings-group="translation-options"><div class="slb-settings-group-heading"><i class="fa-solid fa-sliders" aria-hidden="true"></i><strong>${uiHtml("번역 옵션")}</strong></div><button type="button" class="slb-settings-info" aria-label="${uiHtml("번역 옵션")}: ${uiHtml("도움말")}" data-slb-help="${uiHtml("제목과 호출 키워드 번역은 읽기용이며 발동 설정은 그대로입니다. 메모리북 연동 시 원문과 번역 언어가 일치하는 미리보기를 재사용하고 체크한 항목 중 빠진 것만 번역합니다.")}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><div class="slb-settings-group-body">
                <fieldset class="slb-translation-targets">
                    <legend>${uiHtml("번역할 항목")}</legend>
                    <div class="slb-mobile-display-options">
                        <label><input type="checkbox" id="slb-translate-content"> ${uiHtml("본문")}</label>
                        <label><input type="checkbox" id="slb-translate-title"> ${uiHtml("제목")}</label>
                        <label><input type="checkbox" id="slb-translate-keywords"> ${uiHtml("호출 키워드")}</label>
                    </div>
                </fieldset>
                <div class="slb-mobile-display-options slb-translation-display-options">
                    <label><input type="checkbox" id="slb-hide-translated-source"> ${uiHtml("번역본이 있으면 원문 대신 번역본 표시")}</label>
                </div>
                <label class="slb-field slb-prompt-field"><small>${uiHtml("AI 번역 추가 지시 (선택)")}</small>
                    <textarea id="slb-translate-prompt" class="text_pole" rows="3" placeholder="${uiHtml("문체, 고유명사, 용어 통일 규칙 등 추가 번역 지시문을 입력하세요. (AI 번역 전용)")}"></textarea>
                </label>
                </div></section>
                        <div id="slb-quick-options-host"></div>
                    </div>
                </details>
                <details class="slb-settings-card slb-advanced-settings">
                    <summary><span><i class="fa-solid fa-sliders" aria-hidden="true"></i> ${uiHtml("화면 · 고급 설정")}</span><small>${uiHtml("표시 · 연동")}</small></summary>
                    <div class="slb-settings-card-body">
                        <section class="slb-settings-group slb-settings-group-help" data-settings-group="editor-display"><div class="slb-settings-group-heading"><i class="fa-solid fa-display" aria-hidden="true"></i><strong>${uiHtml("화면 설정")}</strong></div><button type="button" class="slb-settings-info" aria-label="${uiHtml("화면 설정")}: ${uiHtml("도움말")}" data-slb-help="${uiHtml("독립 로어북 서재는 어떤 표시 방식을 선택해도 별도로 열 수 있습니다.")}&#10;${uiHtml("캐릭터 미선택 시 전체 목록. 로어북 연결은 변경되지 않습니다.")}&#10;${uiHtml("PC·모바일 공통. 일괄 편집은 선택한 항목의 발동 설정을 함께 수정하며 번역·삭제 선택에도 사용됩니다.")}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><div class="slb-settings-group-body">
                        <fieldset class="slb-manager-mode-settings">
                            <legend>${uiHtml("실리태번 로어북 화면 표시 방식")}</legend>
                            <div class="slb-manager-mode-options">
                                <label class="slb-manager-mode-choice">
                                    <input type="radio" name="slb-manager-mode" value="native">
                                    <span>${uiHtml("실리태번 기본 화면")}</span>
                                </label>
                                <label class="slb-manager-mode-choice">
                                    <input type="radio" name="slb-manager-mode" value="standard">
                                    <span>${uiHtml("로어북 매니저 통합 화면")}</span>
                                </label>
                                <label class="slb-manager-mode-choice">
                                    <input type="radio" name="slb-manager-mode" value="foldy">
                                    <span>${uiHtml("Foldy 연동 화면")}</span>
                                </label>
                            </div>
                            <small id="slb-manager-mode-status"></small>
                            
                        </fieldset>
                        <div class="slb-linked-world-setting">
                            <label><input type="checkbox" id="slb-filter-linked-lorebooks"> ${uiHtml("선택 캐릭터의 로어북만 표시")}</label>
                            
                        </div>
                        <div class="slb-mobile-display-settings">
                    <strong class="slb-mobile-display-title">${uiHtml("통합 화면 표시 옵션")}</strong>
                    <div class="slb-mobile-display-options">
                        <label><input type="checkbox" id="slb-show-mobile-entry-state"> ${uiHtml("제목 옆 발동 방식 아이콘")}</label>
                        <label><input type="checkbox" id="slb-show-mobile-token-summary"> ${uiHtml("토큰 통계 표시")}</label>
                        <label><input type="checkbox" id="slb-show-mobile-entry-filters"> ${uiHtml("항목 필터 표시")}</label>
                        <label><input type="checkbox" id="slb-show-bulk-edit-toolbar"> ${uiHtml("일괄 편집 버튼 표시")}</label>
                    </div>
                    
                </div>
                        </div></section>
                        <section class="slb-settings-group slb-settings-group-help" data-settings-group="standalone-library"><div class="slb-settings-group-heading"><i class="fa-solid fa-book-open" aria-hidden="true"></i><strong>${uiHtml("독립 로어북 매니저 · 서재")}</strong></div><button type="button" class="slb-settings-info" aria-label="${uiHtml("독립 로어북 매니저 · 서재")}: ${uiHtml("도움말")}" data-slb-help="${uiHtml("로어북별로 일반·기억·세계관·인물록을 선택할 수 있습니다. 이 선택은 원본 로어북과 AI 발동에 영향을 주지 않습니다.")}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><div class="slb-settings-group-body">
                        <fieldset class="slb-library-settings">
                            <legend class="slb-settings-sr-only">${uiHtml("독립 로어북 매니저 · 서재")}</legend>
                            <button type="button" id="slb-open-library" class="menu_button"><i class="fa-solid fa-book-open"></i> ${uiHtml("독립 서재 열기")}</button>
                            
                        </fieldset>
                        </div></section>
                    </div>
                </details>
                <details class="slb-settings-card slb-backup-settings slb-data-settings">
                    <summary><span><i class="fa-solid fa-box-archive" aria-hidden="true"></i> ${uiHtml("데이터 관리")}</span></summary>
                    <div class="slb-backup-body">
                        <section class="slb-settings-group slb-settings-group-help" data-settings-group="backup"><div class="slb-settings-group-heading"><i class="fa-solid fa-box-archive" aria-hidden="true"></i><strong>${uiHtml("로어북 백업")}</strong><small id="slb-backup-count">${uiHtml("열어서 확인")}</small></div><button type="button" class="slb-settings-info" aria-label="${uiHtml("로어북 백업")}: ${uiHtml("도움말")}" data-slb-help="${uiHtml("백업은 이 브라우저에만 저장됩니다. 자동 백업을 켜면 로어북을 열거나 수정할 때 백업하며, 모든 로어북을 합쳐 최근 20개를 보관합니다. 마지막 원문 교체 백업 1개는 별도입니다.")}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><div class="slb-settings-group-body">
                        <div class="slb-backup-toolbar">
                            <label><input type="checkbox" id="slb-auto-backup-enabled"> ${uiHtml("로어북 자동 백업")}</label>
                            <div class="slb-backup-toolbar-actions">
                                <button type="button" id="slb-backup-now" class="menu_button"><i class="fa-solid fa-floppy-disk"></i> ${uiHtml("지금 백업")}</button>
                                <button type="button" id="slb-backup-import" class="menu_button"><i class="fa-solid fa-file-import"></i> ${uiHtml("가져오기")}</button>
                                <button type="button" id="slb-backup-export-all" class="menu_button"><i class="fa-solid fa-file-export"></i> ${uiHtml("전체 백업 내보내기")}</button>
                                <input type="file" id="slb-backup-import-file" accept="application/json,.json" hidden>
                            </div>
                        </div>
                        <button type="button" id="slb-backup-clear" class="menu_button slb-backup-clear"><i class="fa-solid fa-trash-can" aria-hidden="true"></i> ${uiHtml("저장된 백업 모두 삭제")}</button>
                        <div id="slb-backup-list" class="slb-backup-list"></div>
                        </div></section>
                        <section class="slb-settings-group slb-settings-group-help" data-settings-group="export"><div class="slb-settings-group-heading"><i class="fa-solid fa-file-zipper" aria-hidden="true"></i><strong>${uiHtml("로어북 원본 파일 내보내기")}</strong></div><button type="button" class="slb-settings-info" aria-label="${uiHtml("로어북 원본 파일 내보내기")}: ${uiHtml("도움말")}" data-slb-help="${uiHtml("로어북 원본 JSON을 ZIP으로 저장합니다. 위의 백업 내보내기와는 별개입니다.")}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><div class="slb-settings-group-body">
                        <div class="slb-lorebook-export-section">
                            <div class="slb-lorebook-export-tools">
                                <button type="button" id="slb-export-selected-lorebooks" class="menu_button"><i class="fa-solid fa-list-check" aria-hidden="true"></i> ${uiHtml("여러 로어북 선택 내보내기")}</button>
                                <button type="button" id="slb-export-all-lorebooks" class="menu_button"><i class="fa-solid fa-file-zipper" aria-hidden="true"></i> ${uiHtml("모든 로어북 내보내기")}</button>
                            </div>
                        </div>
                        </div></section>
                        <section class="slb-settings-group slb-settings-group-help" data-settings-group="data"><div class="slb-settings-group-heading"><i class="fa-solid fa-broom" aria-hidden="true"></i><strong>${uiHtml("데이터 초기화")}</strong></div><button type="button" class="slb-settings-info" aria-label="${uiHtml("데이터 초기화")}: ${uiHtml("도움말")}" data-slb-help="${uiHtml("Termux에서 폴더를 직접 지울 때는 코드가 실행되지 않으므로, 먼저 ‘전체 데이터 초기화’를 눌러주세요.")}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><div class="slb-settings-group-body">
                        <small>${uiHtml("번역본 초기화는 읽기용 번역 기록만, 백업 초기화는 이 브라우저의 보관본만 삭제합니다. 전체 데이터 초기화는 확장 설정·번역·백업·캐시를 삭제합니다. 실제 로어북은 유지합니다.")}</small>
                        <div class="slb-data-actions">
                            <button type="button" id="slb-clear-translations" class="menu_button"><i class="fa-solid fa-language"></i> ${uiHtml("번역본 초기화")}</button>
                            <button type="button" id="slb-clear-backups" class="menu_button"><i class="fa-solid fa-box-archive"></i> ${uiHtml("백업 초기화")}</button>
                            <button type="button" id="slb-reset-extension" class="menu_button slb-danger-button"><i class="fa-solid fa-trash-can"></i> ${uiHtml("전체 데이터 초기화")}</button>
                        </div>
                        </div></section>
                    </div>
                </details>
            </div>
        </div>`;
export const quickMarkup=()=>`
            <section class="slb-settings-group slb-settings-group-help" data-settings-group="bulk-translation"><div class="slb-settings-group-heading"><i class="fa-solid fa-layer-group" aria-hidden="true"></i><strong>${uiHtml("로어북 단위 번역")}</strong></div><button type="button" class="slb-settings-info" aria-label="${uiHtml("로어북 단위 번역")}: ${uiHtml("도움말")}" data-slb-help="${uiHtml("로어북을 하나 이상 선택해 미번역 항목만 번역하거나 전체 재번역을 진행합니다.")}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><div class="slb-settings-group-body">
            <div class="slb-bulk-action">
                <button type="button" class="menu_button slb-translate-book" id="slb-translate-book"><i class="fa-solid fa-layer-group" aria-hidden="true"></i><span>${uiHtml("로어북 일괄 번역")}</span></button>
                <small class="slb-bulk-status" id="slb-bulk-status" role="status"></small>
            </div>
            </div></section>
            <section class="slb-settings-group" data-settings-group="automatic-translation"><div class="slb-settings-group-heading"><i class="fa-solid fa-arrows-rotate" aria-hidden="true"></i><strong>${uiHtml("자동 번역 · 원문 반영 설정")}</strong></div><div class="slb-settings-group-body">
            <section class="slb-auto-options" aria-label="${uiHtml("자동 번역 및 원문 반영 설정")}">
                <div class="slb-auto-option-grid">
                    <label><input type="checkbox" id="slb-translate-missing"> ${uiHtml("항목 열 때 자동 번역")}</label>
                    <label><input type="checkbox" id="slb-auto-translate"> ${uiHtml("원문 변경 시 재번역")}</label>
                    <label><input type="checkbox" id="slb-auto-sync"> ${uiHtml("번역 수정 시 원문 자동 반영")}</label>
                </div>
            </section>
            </div></section>`;
