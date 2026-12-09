// Detailed walkthroughs restored from the retained bilingual manual and current extension documentation.
// Keep these alongside the matching interactive panels; line arrays are intentional reading breaks.
export const memoryGuideDetails={
  "mode": [
    [
      "어디서 여나요?",
      "Where to open it",
      [
        "1:1 캐릭터 채팅에서 확장 메뉴 → 메모리 북을 엽니다.",
        "상단 모드에서 For 게으름뱅이를 선택하면 이 설명서의 기능을 사용할 수 있습니다."
      ],
      [
        "In a one-to-one character chat, open Extensions → Memory Books.",
        "Choose For Sloth at the top to use the functions in this guide."
      ]
    ],
    [
      "기존 메모리북",
      "Original Memory Books",
      [
        "원본 기능인 구간 지정, 일반 기억, 클립, 주제별 클립, 통합과 압축을 계속 사용하고 싶다면 기존 메모리북 모드를 고르세요."
      ],
      [
        "Choose Original to keep using the original range, memory, clip, topic clip, consolidation and compression workflows."
      ]
    ]
  ],
  "books": [
    [
      "두 책 연결하기",
      "Link two books",
      [
        "로어북 준비에서 서로 다른 Nexus와 Memory를 선택합니다.",
        "이 캐릭터와 연동된 로어북만 표시를 끄면 연결되지 않은 책도 고를 수 있습니다.",
        "캐릭터 로어북 자동 연동을 사용하면 지정한 책을 캐릭터의 추가 로어북으로 연결합니다. 지정 해제는 파일 삭제가 아닙니다."
      ],
      [
        "Choose two distinct books in Lorebook setup.",
        "Turn off Show only linked books to choose a book that is not already linked.",
        "Auto-link adds the selected books to the character’s additional lorebooks. Unlinking does not delete a file."
      ]
    ]
  ],
  "overview-books": [
    [
      "예를 들어 어제 다투고 오늘 화해했다면?",
      "Suppose they argued yesterday and reconciled today",
      [
        "Core에는 계속 알아야 할 관계와 사실을 남깁니다.",
        "Current에는 화해한 현재 관계와 아직 이어지는 일을 반영합니다.",
        "Anchor에는 필요할 때 다시 꺼낼 개별 추억을, NPC에는 인물별 정보를 남깁니다.",
        "Memory에는 어제 다툰 사건과 오늘 화해한 사건을 각각 완료된 Scene으로 저장합니다."
      ],
      [
        "Core retains enduring facts and relationships.",
        "Current reflects the reconciliation and ongoing situation.",
        "Anchor keeps individual long-term memories for later recall; NPC keeps facts about people.",
        "Memory preserves the argument and reconciliation as completed Scenes."
      ]
    ],
    [
      "무엇이 달라지나요?",
      "What changes over time?",
      [
        "Nexus의 현재 상태는 새 사건에 따라 갱신됩니다.",
        "이미 완료된 Memory의 사건 본문은 시간이 지났다는 이유만으로 합치거나 줄이지 않습니다."
      ],
      [
        "Nexus continuity is updated as events happen.",
        "Memory does not automatically merge or shorten completed Scenes just because they age."
      ]
    ]
  ],
  "branch": [
    [
      "같은 캐릭터로 여러 AU를 진행한다면",
      "Separate alternate universes",
      [
        "고급 설정 → 채팅별 로어북 / 분기에서 이 채팅에만 로어북 따로 지정을 선택합니다.",
        "기존 기억을 이어가려면 원본 로어북 복사, 완전히 다른 이야기를 시작하려면 빈 로어북으로 시작을 선택하세요.",
        "공용 기억은 여러 채팅에 영향을 줄 수 있으므로 변경 전에 현재 연결된 책을 확인하세요."
      ],
      [
        "In Advanced settings → Chat-specific books / branching, choose separate books for this chat.",
        "Copy the original books for a continuation; start with empty books for a new story.",
        "Shared memories can affect more than one chat. Check the linked books before changing them."
      ]
    ],
    [
      "이미 요약한 로어북이 있다면",
      "Existing summary lorebooks",
      [
        "원본을 먼저 백업하세요.",
        "이미 기억으로 저장한 원문 메시지 번호는 기억 정비소의 요약 건너뛸 구간 등록에서 관리합니다.",
        "기존 STMB_start/end 정보만으로 수집 완료 상태나 최근 Scene 회전이 보장되지는 않습니다."
      ],
      [
        "Back up the original books first.",
        "Register source message ranges already preserved in Workshop’s Register ranges to skip.",
        "Old STMB_start/end metadata alone does not establish collection completion or recent-Scene rotation."
      ]
    ]
  ],
  "ai": [
    [
      "RP와 수집을 분리할 수 있어요",
      "Separate roleplay and collection AI",
      [
        "실리태번의 연결 프로필 또는 메모리북 AI 프로필을 선택합니다.",
        "RP에 쓰는 모델과 별도의 프로필을 지정해도 RP 연결은 바뀌지 않습니다.",
        "요약 검증을 켠 경우 고급 설정의 요약 검증 AI도 따로 지정할 수 있습니다. 검증 AI를 바꿔도 첫 수집 AI는 그대로입니다."
      ],
      [
        "Choose a SillyTavern connection profile or a Memory Books AI profile.",
        "Using a separate collection profile does not change the roleplay connection.",
        "When verification is enabled, set its AI separately in Advanced settings. It does not replace the initial collection AI."
      ]
    ]
  ],
  "prompts": [
    [
      "처음에는 디폴트로 시작하세요",
      "Start with Default",
      [
        "디폴트: Scene 분량 제한 없음",
        "밀도형: 목표 500단어, 최대 지침 550단어. 상세한 대사, 감정과 사건의 맥락을 남기고 싶을 때.",
        "압축형: 목표 300단어, 최대 지침 330단어. 사건의 핵심 전환과 중요한 대사를 간결하게 남길 때.",
        "핵심형: 목표 150단어, 최대 지침 165단어. 원인, 선택, 결과와 다음 장면에 필요한 핵심을 남길 때."
      ],
      [
        "Default: no Scene word limit.",
        "Dense: target 500, guidance max 550 words. Keep rich dialogue, emotional and causal details.",
        "Compact: target 300, guidance max 330 words. Condense prose while preserving turning points and key lines.",
        "Essential: target 150, guidance max 165 words. Focus on causes, choices, outcomes and continuity."
      ]
    ],
    [
      "내 프롬프트 만들기",
      "Custom prompts",
      [
        "기본 프롬프트를 복제한 뒤 수정하고 저장할 수 있습니다.",
        "라이브러리에서 전체 보기, 복제, 수정, 저장, 이름 변경과 호환 JSON 가져오기 / 내보내기를 지원합니다."
      ],
      [
        "Duplicate a built-in prompt, edit it, then save.",
        "The prompt library supports full view, duplicate, edit, save, rename, and compatible JSON import/export."
      ]
    ]
  ],
  "injection": [
    [
      "네 가지 방식",
      "Four recall modes",
      [
        "상시: 매번 RP가 읽도록 설정합니다.",
        "벡터: 장면과 관련 있는 기억을 검색해 불러옵니다. 실리태번 벡터 저장소를 설정해야 합니다.",
        "키워드: 해당 키워드가 발동할 때 불러옵니다.",
        "미주입: 기록은 보관하지만 RP에 주입하지 않습니다."
      ],
      [
        "Always-on: makes the record available on every turn.",
        "Vector: retrieves relevant memories; configure SillyTavern’s vector storage.",
        "Keywords: activates on matching keywords.",
        "No injection: keeps the record without injecting it into RP."
      ]
    ],
    [
      "신규 항목과 기존 기억",
      "New versus existing memories",
      [
        "로어북 준비의 주입 설정은 새로 만드는 기억의 기본값입니다.",
        "이미 저장된 기억을 바꾸려면 기억 정비소의 기억 주입 변경을 사용하세요.",
        "월드인포나 정비소에서 직접 지정한 방식은 자동 규칙보다 우선하며 다음 수집에도 유지됩니다."
      ],
      [
        "Lorebook setup defines recall defaults for new entries.",
        "Use Workshop’s Change memory injection to change saved entries.",
        "Manual changes in World Info or Workshop override automatic defaults and persist through subsequent collections."
      ]
    ]
  ],
  "mini": [
    [
      "다섯 버튼의 차이",
      "Five shortcuts",
      [
        "기억 수집: 아직 수집하지 않은 완료 사건을 모읍니다.",
        "구간 수집: 특정 메시지 범위나 표시한 장면만 수집합니다.",
        "사이드 프롬프트: 일기나 명대사를 기억 수집과 별도로 실행합니다.",
        "수집 시작점 지정: 이후 일반 수집이 시작할 메시지를 정합니다.",
        "수집 시작점 해제: 수동 지정한 시작점만 초기화합니다."
      ],
      [
        "Collect memories: collect completed, uncollected events.",
        "Collect a range: collect a selected message range or marked scene.",
        "Side Prompts: run diaries or quotes separately.",
        "Set collection start: choose where ordinary collection begins.",
        "Clear collection start: remove only the manually set starting point."
      ]
    ]
  ],
  "collect": [
    [
      "일반 수집 순서",
      "Ordinary collection",
      [
        "1. 수집 범위, 수집 AI, 요약 프롬프트, 저장 대상과 Hide를 확인합니다.",
        "2. 이번 수집에만 적용할 요청이 있다면 입력합니다.",
        "3. 수집을 시작하고 결과를 검토한 뒤 저장하거나 취소합니다.",
        "입력창에 /nextmemory를 입력해도 같은 기능을 열 수 있습니다."
      ],
      [
        "1. Check range, AI, summary prompt, destination and Hide.",
        "2. Add a one-time instruction if needed.",
        "3. Start collection, review the result, then save or cancel.",
        "Use /nextmemory to open the same function."
      ]
    ]
  ],
  "range": [
    [
      "특정 사건만 수집하고 싶을 때",
      "Collect only a specific event",
      [
        "예: 메시지 120번부터 145번까지가 화해하는 장면이라면 120-145를 입력하세요.",
        "이미 수집한 메시지는 제외됩니다. 표시해 둔 장면도 선택할 수 있습니다.",
        "명령어: /scenememory 120-145"
      ],
      [
        "Example: if messages 120 through 145 contain a reconciliation, enter 120-145.",
        "Already collected messages are excluded. You can also use marked scenes.",
        "Command: /scenememory 120-145"
      ]
    ]
  ],
  "progress": [
    [
      "작업 중에는",
      "While collecting",
      [
        "원문 준비 화면은 AI 요청 직전에 닫힙니다.",
        "챗탑바나 미니 메뉴에서 작업 상태를 확인할 수 있습니다.",
        "저장이 시작되기 전까지는 취소할 수 있습니다. 수집이 끝나면 결과 확인 창을 엽니다."
      ],
      [
        "The source-preparation window closes just before the AI request.",
        "Check progress in the chat top bar or mini menu.",
        "Cancel before saving begins. Open the review after generation finishes."
      ]
    ]
  ],
  "review": [
    [
      "결과 확인과 저장",
      "Review and save",
      [
        "새 Scene과 Nexus 변경을 제목별로 펼쳐 읽습니다.",
        "번역 버튼으로 번역문을 확인할 수 있습니다. 일반 수집은 검토 후 저장 / 취소하는 방식이며 별도 본문 편집 단계는 없습니다.",
        "완료된 사건은 Memory, 계속 알아야 할 사실과 현재 상태는 Nexus에 저장합니다.",
        "수집을 취소하면 새 기억을 저장하지 않고 원문도 숨기지 않습니다. 실패 안내가 나오면 사유를 확인하고 다시 수집할 수 있습니다."
      ],
      [
        "Expand new Scenes and Nexus updates by title.",
        "Use translation to inspect the text. Ordinary collection has save/cancel review, not a separate body-edit stage.",
        "Completed events go to Memory; facts and continuity go to Nexus.",
        "Cancelling saves no new memories and hides no source messages. Check failure guidance before trying again."
      ]
    ]
  ],
  "start": [
    [
      "120번부터 시작하고 싶다면",
      "Start from message 120",
      [
        "수집 시작점 지정에서 120번을 입력합니다. 명령어로는 /stmb-set-highest 119입니다.",
        "앞의 0~119번 메시지는 수집 완료로 기록되거나 숨겨지지 않습니다.",
        "0번부터 시작을 직접 지정하려면 /stmb-set-highest -1을 사용합니다.",
        "수집 시작점 해제 또는 /stmb-set-highest none은 수동 지정만 없애며 저장한 기억과 실제 수집 이력은 유지합니다."
      ],
      [
        "Set the collection start to 120. The equivalent command is /stmb-set-highest 119.",
        "Messages 0–119 are not marked collected or hidden.",
        "Use /stmb-set-highest -1 to explicitly start at 0.",
        "Clear the start or use /stmb-set-highest none to remove only that manual override; saved memories and collection history stay intact."
      ]
    ]
  ],
  "auto": [
    [
      "자동 수집을 쓰기 전에",
      "Before enabling auto collection",
      [
        "처음에는 수동 수집으로 결과가 원하는 방식으로 저장되는지 확인하는 것을 추천합니다.",
        "자동 수집에서도 /hide 처리와 남길 최근 수집 메시지 수가 적용됩니다.",
        "실패하거나 검증되지 않은 메시지는 숨기지 않습니다."
      ],
      [
        "Try manual collection first to check that results match your preferences.",
        "Auto collection uses the same Hide and retained-recent-message settings.",
        "Failed or unverified messages are not hidden."
      ]
    ]
  ],
  "side-config": [
    [
      "내장 사이드 프롬프트",
      "Built-in Side Prompts",
      [
        "Diary: 캐릭터가 쓴 일기를 따로 모읍니다.",
        "Memorable Quotes: 실제 대사를 명대사 모음으로 기록합니다.",
        "원하는 프롬프트를 고르고 저장할 책과 주입 방식을 지정하세요. 필요하면 슬롯이나 사용자 프롬프트를 추가할 수 있습니다.",
        "기본 미주입이며 상시, 벡터, 키워드도 고를 수 있습니다. 생성한 전용 책은 다음 실행부터 저장처가 됩니다."
      ],
      [
        "Diary: collect the character’s journal.",
        "Memorable Quotes: collect memorable lines actually spoken.",
        "Choose a prompt, destination and recall mode. Add custom prompts or slots as needed.",
        "No injection is the default. Always-on, vector and keywords are also available. A newly created destination is reused next time."
      ]
    ]
  ],
  "side-run": [
    [
      "이번에만 실행하기",
      "Run once",
      [
        "미니 메뉴 또는 기본 화면에서 사이드 프롬프트를 엽니다.",
        "채팅 범위 또는 저장된 Scene을 선택합니다.",
        "이번에 실행할 프롬프트만 체크하세요. 저장처가 지정되어 있다면 평소 체크 여부와 상관없이 선택할 수 있습니다.",
        "숨긴 메시지도 읽을 수 있으며 이번 실행으로 일반 수집 범위나 Hide는 바뀌지 않습니다."
      ],
      [
        "Open Side Prompts from the main screen or mini menu.",
        "Select a chat range or saved Scene.",
        "Check only prompts you want this time. Configured destinations are available regardless of their usual checkbox.",
        "Hidden messages can be read. A standalone run does not change collection ranges or Hide."
      ]
    ]
  ],
  "side-review": [
    [
      "일기 초안이 마음에 들지 않는다면",
      "If a diary draft needs editing",
      [
        "원문 또는 번역문을 펼쳐 확인하고 편집할 수 있습니다.",
        "키워드 주입을 사용한다면 저장 전 검토 화면에서 키워드도 수정합니다.",
        "저장할 초안만 선택하세요. 변경된 번역 문단만 역번역하며 실패하면 편집 내용을 유지하고 저장하지 않습니다."
      ],
      [
        "Inspect and edit either the original or translated draft.",
        "If using keyword recall, edit keywords in the review.",
        "Select only drafts to save. Changed translated paragraphs are translated back; failure keeps edits without saving."
      ]
    ]
  ],
  "npc": [
    [
      "이미 있는 NPC 책 연결하기",
      "Link an existing NPC book",
      [
        "사이드 프롬프트 아래 NPC 관리 (선택)에서 기존 로어북을 지정합니다.",
        "자동 연동을 켜면 지정과 해제가 추가 로어북 목록에도 반영됩니다."
      ],
      [
        "Choose an existing book in NPC management below Side Prompts.",
        "When auto-link is enabled, linking or unlinking updates the additional lorebook list."
      ]
    ]
  ],
  "npc-review": [
    [
      "인물별로 정리하고 싶다면",
      "Organize people separately",
      [
        "기억 정비소 → NPC 정리에서 기존 책 또는 새 로어북 이름과 주입 방식을 선택합니다.",
        "개별 NPC 기록은 AI 없이 복사할 수 있습니다. 여러 인물이 섞인 항목은 분석에 동의한 뒤 분리 제안을 확인하세요.",
        "원본은 보존하고 검증된 활성 복사본만 현재 서사에서 중복 주입을 대신합니다.",
        "이후에는 NPC 관리의 자동 실행 또는 사이드 프롬프트 단독 실행창의 NPC 기록으로 갱신할 수 있습니다."
      ],
      [
        "Open Workshop → Organize NPCs and choose an existing or new book plus recall mode.",
        "Individual NPC records can be copied without AI; mixed-person entries require consent and review of separation proposals.",
        "Originals are preserved; only verified active copies replace duplicate injection.",
        "For later updates, use NPC automatic execution or the NPC records option in the standalone Side Prompt window."
      ]
    ]
  ],
  "workshop": [
    [
      "어떤 기능을 누르면 될까요?",
      "Which function should I choose?",
      [
        "기억이 얼마나 쌓였는지 확인 → 기억 개요",
        "중복되거나 충돌하는 관계·설정 정리 → Nexus 분석 및 정리",
        "이야기 설정 변경, 없던 사건 추가, 타임스킵 → 기억 조작",
        "완료 사건을 합치거나 나누거나 짧게 만들기 → Scene 정비",
        "기억이 RP에 들어오는 방식 변경 → 기억 주입 변경",
        "방금 수집하거나 정비한 결과 복원 → 해당 되돌리기",
        "이미 저장한 원문을 다시 수집하지 않기 → 요약 건너뛸 구간 등록"
      ],
      [
        "Inspect accumulated memories → Memory overview.",
        "Clean duplicates or contradictions → Nexus analysis and cleanup.",
        "Revise canon, insert events or time skip → Memory revision.",
        "Merge, split or shorten completed events → Scene maintenance.",
        "Change recall behavior → Change memory injection.",
        "Restore collection or maintenance changes → the corresponding Undo action.",
        "Avoid collecting preserved source ranges again → Register ranges to skip."
      ]
    ],
    [
      "정비 중에는",
      "While working",
      [
        "Sloth 기본 화면의 현재 기억 옆에서 기억 정비소를 엽니다.",
        "AI 작업 중 창을 닫을 수 있고 완료 후 변경안을 검토합니다. 뒤로 버튼으로 정비소 메뉴로 돌아갑니다."
      ],
      [
        "Open Workshop beside Current memories on the Sloth home screen.",
        "You can close Workshop during an AI job and review results afterward. Back returns to the Workshop menu."
      ]
    ]
  ],
  "overview": [
    [
      "읽기 전용 화면",
      "Read-only",
      [
        "전체 Scene 수와 상시 Scene 수, 역할별 분량과 중복 문단을 확인합니다.",
        "기억 제목을 펼쳐 저장된 본문과 호환 확장의 저장 번역을 읽을 수 있습니다.",
        "이 화면에서는 기억을 바꾸지 않습니다. 수정이 필요하면 Nexus 분석 및 정리나 기억 조작을 사용하세요."
      ],
      [
        "Inspect total and always-on Scenes, role lengths and duplicate paragraphs.",
        "Expand a record to read its text and available stored translations from compatible extensions.",
        "This is read-only. Use Nexus cleanup or Memory revision to edit."
      ]
    ]
  ],
  "nexus": [
    [
      "중복 또는 앞뒤가 맞지 않는 기억을 발견했다면",
      "If facts are duplicated or contradict each other",
      [
        "예: Core에는 오래된 친구라고 두 번 적혀 있고 Current에는 이미 화해했는데 아직 다투는 중이라고 적혀 있을 때.",
        "분석 및 정리 → 원하는 제안 체크 → 전체 변경 전후 확인 → 선택한 변경 적용.",
        "번역으로 이유와 근거를 확인하고 수정된 기억을 직접 편집할 수 있습니다.",
        "Core에서 Anchor로 옮기면 매번 RP에 주입되지 않을 수 있습니다. 확인 필요 항목은 직접 검토하세요."
      ],
      [
        "Example: Core says they are longtime friends twice, and Current still says they are arguing after reconciliation.",
        "Analyze → select proposals → inspect before/after → apply selected changes.",
        "Translate reasons and evidence, and edit the proposed text.",
        "Moving Core to Anchor can change recall. Inspect items flagged for review yourself."
      ]
    ]
  ],
  "retcon": [
    [
      "이럴 때 기억 조작을 사용하세요",
      "When to use Memory revision",
      [
        "기존 설정이나 사건을 수정·제거하거나, 채팅으로 진행하지 않은 사건을 새로 기억에 넣고 싶을 때 사용합니다.",
        "기억 조작 → 원하는 변경 입력 → 기억 분석하기.",
        "아래 세 가지 예시를 버튼으로 입력하고 각각 다른 변경안을 확인해 보세요."
      ],
      [
        "Use revision to change or remove past canon, or add events not played out in chat.",
        "Memory revision → describe the change → Analyze memories.",
        "Try the three request examples and inspect their distinct proposals."
      ]
    ],
    [
      "설정 수정",
      "Revise facts",
      [
        "“두 사람이 지금까지 한 번도 함께 여행한 적 없는 설정으로 바꿔줘.”",
        "기존 여행 관련 기억을 수정하거나 해당 사건을 제거하는 제안을 확인합니다."
      ],
      [
        "“Change the story so the two have never traveled together.”",
        "Inspect revisions or removals of travel-related memories."
      ]
    ],
    [
      "사건 추가",
      "Add an event",
      [
        "“첫 데이트 전에 함께 생일을 보낸 기억을 추가해줘.”",
        "기존 사건 순서 사이에 새 생일 Scene을 추가하고 관련 관계나 앵커 기억을 갱신하는 제안을 확인합니다."
      ],
      [
        "“Add a memory of celebrating a birthday together before their first date.”",
        "Inspect a new birthday Scene in the correct chronology and related relationship or Anchor updates."
      ]
    ],
    [
      "타임스킵",
      "Time skip",
      [
        "“앞으로 5년간 두 사람이 연애를 이어가고, 각자의 직업을 갖고 동거를 시작한 기억을 만들어줘. 그 사이의 중요한 사건은 자연스럽게 구성해줘.”",
        "5년 사이의 중요한 완료 사건과 마지막 현재 상태를 제안받습니다.",
        "적용한 뒤에는 같은 로어북을 연결한 새 채팅에서 이어가세요."
      ],
      [
        "“Create memories of the next five years: they continue dating, start their careers and move in together. Naturally fill in the important events in between.”",
        "Review completed events during the time skip and the final continuity.",
        "After applying, continue in a new chat connected to the same books."
      ]
    ]
  ],
  "retcon-review": [
    [
      "변경안 검토하는 순서",
      "How to review",
      [
        "1. 기억 제목을 눌러 변경 이유 / 이전 / 이후를 펼칩니다.",
        "2. 번역으로 변경 이유와 전후 본문을 읽고, 필요한 경우 편집합니다.",
        "3. 체크박스로 반영할 기억만 선택합니다. 모두 선택도 가능합니다.",
        "4. 선택한 변경 N개 적용을 누르면 선택한 변경만 저장됩니다. 선택하지 않은 기억과 채팅 원문은 그대로 남습니다."
      ],
      [
        "1. Expand each memory to read reason, before and after.",
        "2. Translate and edit the proposed content if needed.",
        "3. Select only the changes you want. Select all is also available.",
        "4. Apply the selected N changes. Unselected memories and chat source stay intact."
      ]
    ],
    [
      "어디까지 바뀔까요?",
      "What can change?",
      [
        "지원되는 활성 Nexus, Memory와 연결 NPC만 분석합니다. 보호, 비활성, 특수, 아카이브 및 채팅 원문은 제외합니다.",
        "관련 없는 기억, 키워드와 활성화 설정은 유지합니다. 모든 관련 기억을 찾아낸다는 보장은 없으므로 제안을 확인하세요.",
        "원문과 번역문에서 편집할 수 있습니다. 실제 확장은 바뀐 번역 문단만 역번역하고 나머지 원문을 보존합니다.",
        "수정된 기억은 이후 일반 수집에 따라 다시 갱신될 수 있습니다. Jev 없이도 사용할 수 있습니다."
      ],
      [
        "Analysis covers supported active Nexus, Memory and linked NPC entries. Protected, inactive, special, archived and chat-source records are excluded.",
        "Unrelated memories, keywords and activation settings stay intact. Review proposals because finding all relevant memories is not guaranteed.",
        "Edit original or translated text. The extension translates back only changed paragraphs, preserving the rest of the original.",
        "Revised memories can be updated by later collection. Jev is not required."
      ]
    ]
  ],
  "scene-merge": [
    [
      "예: 다툰 사건과 화해한 사건",
      "Example: argument and reconciliation",
      [
        "이어지는 완료 Scene을 선택해 한 기록으로 정리하고 변경안을 검토합니다.",
        "후보가 없다면 분석·제외·실패 수치를 확인하세요. 자동으로 아무 사건이나 합치지 않습니다."
      ],
      [
        "Select related completed Scenes to consolidate and inspect the proposal.",
        "If no candidates are available, inspect analyzed, excluded and failed counts. Unrelated events are not merged automatically."
      ]
    ]
  ],
  "scene-split": [
    [
      "예: 한 Scene에 다툼과 사과가 섞였다면",
      "Example: two events in one Scene",
      [
        "서로 다른 사건으로 나눌 제안을 받아 확인합니다.",
        "원문 범위와 순서를 검증할 수 있는 지원 대상 완료 Scene에 사용합니다.",
        "여러 사건이 같은 메시지를 참고할 수 있지만 분할 후 원래 범위 밖의 메시지를 추가하지 않습니다."
      ],
      [
        "Request a split and review the distinct events.",
        "Use supported completed Scenes with verifiable source ranges and order.",
        "Events may share a source message, but splitting cannot add messages outside the original range."
      ]
    ]
  ],
  "scene-shorten": [
    [
      "예: 유독 길게 저장된 사건 하나",
      "Example: an unusually long event",
      [
        "대상이 되는 Scene을 고른 뒤 줄인 내용을 이전 본문과 비교합니다.",
        "AI는 Scene 부분만 줄입니다. 직접 편집할 때는 Timeline, Scene, Result 전체를 수정할 수 있습니다.",
        "사건 정비는 필요할 때만 사용하세요. 오래됐다고 자동으로 압축하는 기능은 아닙니다."
      ],
      [
        "Choose a Scene and compare shortened text with the original.",
        "AI shortens only Scene prose. Manual editing may change Timeline, Scene and Result.",
        "Use maintenance as needed. Memories are not automatically compressed with age."
      ]
    ]
  ],
  "inject": [
    [
      "책이나 역할 전체를 바꾸고 싶다면",
      "Change a whole role",
      [
        "Nexus / Memory / 연결 NPC의 역할별 주입 아이콘을 눌러 방식을 고릅니다.",
        "여러 방식이 섞여 있으면 함께 표시하고 대상이 없으면 하이픈(-)을 표시합니다.",
        "변경 내용을 검토한 뒤 저장하세요. 개별 지정한 기억이 있다면 개별 선택이 우선합니다."
      ],
      [
        "Press recall icons in the Nexus, Memory and linked NPC groups.",
        "Mixed modes are shown together; no applicable entries show a dash.",
        "Review and save. Individual choices override the corresponding bulk settings."
      ]
    ]
  ],
  "individual": [
    [
      "일부 기억만 다르게 호출하고 싶다면",
      "Change only a few memories",
      [
        "처음에는 책별로 5개가 표시됩니다. 더 보기(+5) 또는 전체 보기를 사용할 수 있습니다.",
        "전체 선택은 아직 화면에 보이지 않는 변경 가능한 항목까지 포함합니다.",
        "키워드가 없는 개별 기억에 키워드 방식을 지정할 때 입력할 수 있습니다. 역할별 일괄에서는 해당 항목을 건너뜁니다."
      ],
      [
        "Initially five entries per book appear; use Show more (+5) or Show all.",
        "Select all includes eligible entries not yet displayed.",
        "Individual keyword changes allow missing keywords to be entered. Bulk role changes skip such entries."
      ]
    ]
  ],
  "undo-collect": [
    [
      "방금 수집을 취소하고 싶다면",
      "Undo the latest saved collection",
      [
        "마지막으로 검증·저장된 수집을 되돌립니다. 수집 되돌리기 확인창에서 승인하거나 취소합니다.",
        "그 수집으로 숨긴 원문도 복원합니다. AI 호출은 없습니다.",
        "최초 설정, 외부 책 변경 또는 저장 확인 실패 등으로 복원이 제한될 수 있습니다."
      ],
      [
        "Restore the latest verified saved collection, then confirm or cancel.",
        "Messages hidden by that collection are restored without AI.",
        "Initial setup, external book changes or failed verification can restrict restoration."
      ]
    ]
  ],
  "undo-work": [
    [
      "정비 결과만 되돌리고 싶다면",
      "Undo Workshop changes only",
      [
        "작업 이력에서 종류, 날짜와 변경된 책을 확인합니다.",
        "복원할 작업을 골라 변경 내용을 검토하고 복원 또는 취소합니다.",
        "되돌리기 기록을 저장할 수 없다면 작업을 취소하거나 기록 없이 저장할지 선택할 수 있습니다."
      ],
      [
        "Inspect action type, date and changed books in history.",
        "Select an operation, review its restoration, then restore or cancel.",
        "If an undo record cannot be stored, choose cancellation or saving without guaranteed undo."
      ]
    ]
  ],
  "skip": [
    [
      "예: 이미 다른 곳에 요약해 둔 구간",
      "Example: ranges already summarized",
      [
        "기존 Memory에 0~18번, 22~25번 메시지를 저장했다면 0-18, 22-25를 입력합니다.",
        "일치하는 구절은 확인을 돕는 단서일 뿐입니다. 실제 저장한 범위만 등록하세요.",
        "빈 칸으로 등록을 해제합니다. 시작점 지정과는 다른 기능입니다."
      ],
      [
        "If existing Memory preserves messages 0–18 and 22–25, enter 0-18, 22-25.",
        "Matching text is only a clue; register only ranges actually preserved.",
        "Clear the field to unregister. This is different from setting a collection start."
      ]
    ]
  ],
  "advanced-ai": [
    [
      "AI 설정 각각의 용도",
      "Which AI is used for what?",
      [
        "이 채팅 수집 AI 별도 기억: 현재 채팅의 수집 모델을 별도로 기억합니다.",
        "요약 검증 AI: 검증 및 재시도를 켠 경우 사용합니다.",
        "초안 번역 AI: 사이드 프롬프트와 기억 정비소 번역에 공통 사용합니다. 수정한 번역 문단의 역번역에도 관여합니다.",
        "기억 정비소 AI: Nexus 정리, 기억 조작, Scene 정비, NPC 분석에 사용합니다."
      ],
      [
        "Remember collection AI for this chat: keep the current chat’s own collection profile.",
        "Verification AI: used when summary review/retry is enabled.",
        "Draft translation AI: shared by Side Prompts and Workshop translation, including translation back of edited paragraphs.",
        "Workshop AI: used for Nexus cleanup, revision, Scene maintenance and NPC analysis."
      ]
    ]
  ],
  "chat-settings": [
    [
      "세 설정을 구분해서 사용하세요",
      "Three separate settings",
      [
        "/hide 처리: 수집된 원문을 다음 RP 요청에서 제외합니다. 채팅을 삭제하지 않습니다.",
        "남길 최근 수집 메시지 수: 이미 저장한 메시지 중 최근 몇 개를 원문 맥락으로 유지할지 정합니다.",
        "메시지 삭제 시 자동 롤백: 마지막으로 수집한 채팅 끝부분을 삭제했을 때, 안전하게 복원할 수 있으면 마지막 수집을 되돌립니다."
      ],
      [
        "Hide: excludes collected source from future RP requests, without deleting chat.",
        "Retained recent collected messages: keeps some recent collected source messages in context.",
        "Auto rollback on message deletion: restores the latest collection when deletion from its collected chat end is verified and restoration is safe."
      ]
    ]
  ],
  "mini-settings": [
    [
      "내 입력창에 맞게",
      "Customize the mini menu",
      [
        "수집 알림은 자동 수집을 꺼도 작동합니다.",
        "입력창 표시 여부, 20개 아이콘 중 모양, 왼쪽 / 오른쪽 위치와 크기를 지정할 수 있습니다. 기본 아이콘은 책, 크기는 14px입니다.",
        "작업 중에는 회전하는 모래시계, 완료 후에는 지정한 아이콘으로 돌아옵니다."
      ],
      [
        "Reminders work even with automatic collection off.",
        "Choose visibility, one of twenty icons, left/right placement and size. Default: book icon, 14px.",
        "During work the icon shows a spinning hourglass and returns to the chosen icon afterward."
      ]
    ]
  ],
  "stats": [
    [
      "무슨 수치를 보여주나요?",
      "What is measured?",
      [
        "AI 사용량: 입력, 출력, 캐시 토큰 및 비용.",
        "수집 시간: 소요 시간과 요청 횟수.",
        "저장 결과: 새 Scene 수, 생성하거나 갱신한 Nexus 항목 수.",
        "수집 상태: 저장 성공 / 실패.",
        "RP 모델이 아니라 기억 수집 및 관련 작업 AI의 사용량입니다."
      ],
      [
        "AI usage: input, output, cached tokens and cost.",
        "Duration and AI request count.",
        "Saved results: new Scenes and created/updated Nexus entries.",
        "Collection status: saved or failed.",
        "These are collection-related AI measurements, not roleplay model usage."
      ]
    ],
    [
      "실패 또는 경고가 나왔다면",
      "If a failure or warning appears",
      [
        "저장된 기억과 Hide 상태를 먼저 확인하세요. 이미 저장 성공한 결과를 무조건 다시 수집하면 안 됩니다.",
        "통계에는 채팅 본문이나 인증 정보를 저장하지 않습니다.",
        "중단된 수집 되돌리기는 정비소에서 마지막 수집 되돌리기를 다시 실행합니다."
      ],
      [
        "Check the saved memories and Hide status before retrying. Do not blindly re-collect a successfully saved range.",
        "Statistics do not store chat text or credentials.",
        "Retry an interrupted collection rollback using Workshop’s Undo latest collection."
      ]
    ]
  ],
  "debug": [
    [
      "오류 제보",
      "Reporting an issue",
      [
        "고급 설정 맨 아래에서 디버그 로그를 열어 복사하세요.",
        "발생한 기능과 직전 작업을 함께 알려 주면 재현에 도움이 됩니다."
      ],
      [
        "Open Debug logs at the bottom of Advanced settings and copy the log.",
        "Include the function and preceding action to help reproduce the issue."
      ]
    ]
  ]
};
