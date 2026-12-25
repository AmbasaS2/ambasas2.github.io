// Bilingual reading copy for the 37 contextual walkthroughs. The simulator owns the independent UI state.
export const memoryGuideDetails={
  "mode": [
    {
      "icon": "🔀",
      "title": [
        "어디서 여나요?",
        "Where to open it"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "1:1 캐릭터 채팅에서 확장 메뉴 → 메모리 북을 엽니다.",
            "In a one-to-one character chat, open Extensions → Memory Books."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "상단 모드에서 For 게으름뱅이를 선택하면 이 설명서의 기능을 사용할 수 있습니다.",
            "Choose For Sloth at the top to use the functions in this guide."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "기존 메모리북",
        "Original Memory Books"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "원본 기능인 구간 지정, 일반 기억, 클립, 주제별 클립, 통합과 압축을 계속 사용하고 싶다면 기존 메모리북 모드를 고르세요.",
            "Choose Original to keep using the original range, memory, clip, topic clip, consolidation and compression workflows."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "기본 모드와 탭",
        "Default mode and tabs"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "1:1 채팅에서는 For 게으름뱅이가 기본입니다. 그룹 채팅은 기존 메모리북 모드를 사용합니다.",
            "For Sloth is the one-to-one default; group chats use Original."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "탭 전환은 기능 화면을 바꾸는 것이고, 모드 변경은 사용할 메모리북 방식을 바꾸는 것입니다.",
            "Switching tabs changes the workspace, not the selected memory mode."
          ]
        }
      ]
    }
  ],
  "books": [
    {
      "icon": "📚",
      "title": [
        "두 책 연결하기",
        "Link two books"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "두 권 지정",
            "Choose two books"
          ],
          "body": [
            "로어북 준비에서 서로 다른 Nexus와 Memory를 선택합니다.",
            "Choose two distinct books in Lorebook setup."
          ]
        },
        {
          "kind": "option",
          "label": [
            "연결된 책만 표시",
            "Show linked books only"
          ],
          "body": [
            "이 캐릭터와 연동된 로어북만 표시를 끄면 연결되지 않은 책도 고를 수 있습니다.",
            "Turn off Show only linked books to choose a book that is not already linked."
          ]
        },
        {
          "kind": "option",
          "label": [
            "자동 연동",
            "Auto-link"
          ],
          "body": [
            "캐릭터 로어북 자동 연동을 사용하면 지정한 책을 캐릭터의 추가 로어북으로 연결합니다. 지정 해제는 파일 삭제가 아닙니다.",
            "Auto-link adds the selected books to the character’s additional lorebooks. Unlinking does not delete a file."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "책이 아직 없다면",
        "If a book does not exist"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "첫 수집을 저장할 때 부족한 책만 만듭니다. 기본 이름은 Nexus - 캐릭터 이름, Memory - 캐릭터 이름이에요.",
            "The first saved collection creates only missing books, named Nexus - Character and Memory - Character."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "이름이 겹치면 두 책에 같은 번호를 붙여 구분합니다.",
            "Name collisions use matching numbered suffixes."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "사이드 프롬프트만 사용한다면 Nexus와 Memory 없이도 됩니다.",
            "Side Prompts can run without either memory book."
          ]
        }
      ]
    }
  ],
  "overview-books": [
    {
      "icon": "💡",
      "title": [
        "예를 들어 어제 다투고 오늘 화해했다면?",
        "Suppose they argued yesterday and reconciled today"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "🔵 Core",
            "🔵 Core"
          ],
          "body": [
            "계속 알아야 할 핵심 사실과 관계를 남깁니다.",
            "Retains enduring facts and relationships."
          ]
        },
        {
          "kind": "option",
          "label": [
            "🔵 Current",
            "🔵 Current"
          ],
          "body": [
            "화해한 현재 관계와 아직 이어지는 일을 반영합니다.",
            "Reflects the reconciliation and ongoing situation."
          ]
        },
        {
          "kind": "option",
          "label": [
            "🔗 Anchor",
            "🔗 Anchor"
          ],
          "body": [
            "나중에 필요할 때 다시 꺼낼 개별 장기 기억을 남깁니다.",
            "Keeps individual long-term memories for later recall."
          ]
        },
        {
          "kind": "option",
          "label": [
            "👥 NPC",
            "👥 NPC"
          ],
          "body": [
            "인물마다 알아야 할 정보를 남깁니다.",
            "Keeps facts about individual people."
          ]
        },
        {
          "kind": "option",
          "label": [
            "📕 Memory",
            "📕 Memory"
          ],
          "body": [
            "어제 다툰 사건과 오늘 화해한 사건을 각각 완료된 Scene으로 저장합니다.",
            "Preserves the argument and reconciliation as completed Scenes."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "무엇이 달라지나요?",
        "What changes over time?"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "Nexus의 현재 상태는 새 사건에 따라 갱신됩니다.",
            "Nexus continuity is updated as events happen."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "이미 완료된 Memory의 사건 본문은 시간이 지났다는 이유만으로 합치거나 줄이지 않습니다.",
            "Memory does not automatically merge or shorten completed Scenes just because they age."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "Nexus는 지금의 관계와 핵심 사실, 현재 상태, Anchor와 NPC를 관리하는 책입니다. Memory는 끝난 사건을 저장하는 책입니다.",
            "Nexus maintains relationships, key facts, current continuity, anchors and NPCs. Memory stores completed events."
          ]
        }
      ]
    }
  ],
  "branch": [
    {
      "icon": "🌿",
      "title": [
        "같은 캐릭터로 여러 AU를 진행한다면",
        "Separate alternate universes"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "채팅별 기억",
            "Chat-specific memories"
          ],
          "body": [
            "고급 설정 → 기억 관리 → 채팅별 로어북 / 분기에서 이 채팅에만 로어북 따로 지정을 선택합니다.",
            "In Advanced settings → Memory → Chat-specific books / branching, choose separate books for this chat."
          ]
        },
        {
          "kind": "option",
          "label": [
            "복사 / 빈 책",
            "Copy / empty books"
          ],
          "body": [
            "기존 기억을 이어가려면 원본 로어북 복사, 완전히 다른 이야기를 시작하려면 빈 로어북으로 시작을 선택하세요.",
            "Copy the original books for a continuation; start with empty books for a new story."
          ]
        },
        {
          "kind": "option",
          "label": [
            "공용 기억",
            "Shared memories"
          ],
          "body": [
            "공용 기억은 여러 채팅에 영향을 줄 수 있으므로 변경 전에 현재 연결된 책을 확인하세요.",
            "Shared memories can affect more than one chat. Check the linked books before changing them."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "이미 요약한 로어북이 있다면",
        "Existing summary lorebooks"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "원본을 먼저 백업하세요.",
            "Back up the original books first."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "이미 기억으로 저장한 원문 메시지 번호는 기억 정비소의 요약 건너뛸 구간 등록에서 관리합니다.",
            "Register source message ranges already preserved in Workshop’s Register ranges to skip."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "기존 STMB_start/end 정보만으로 수집 완료 상태나 최근 Scene 회전이 보장되지는 않습니다.",
            "Old STMB_start/end metadata alone does not establish collection completion or recent-Scene rotation."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "분기할 때 확인할 점",
        "Before branching"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "분기의 기본값은 공용 기억입니다.",
            "Branches share memories by default."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "원본 복사는 마지막 저장 시점이 일치할 때 가능합니다.",
            "Copying requires a matching last-save checkpoint."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "이미 수집한 채팅의 책을 변경할 때는 별도 이전 검토가 필요할 수 있어요.",
            "Changing books in an already collected chat may require migration review."
          ]
        }
      ]
    }
  ],
  "ai": [
    {
      "icon": "🤖",
      "title": [
        "RP와 수집을 분리할 수 있어요",
        "Separate roleplay and collection AI"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "수집 프로필",
            "Collection profile"
          ],
          "body": [
            "실리태번의 연결 프로필 또는 메모리북 AI 프로필을 선택합니다.",
            "Choose a SillyTavern connection profile or a Memory Books AI profile."
          ]
        },
        {
          "kind": "option",
          "label": [
            "RP와 분리",
            "Separate from RP"
          ],
          "body": [
            "RP에 쓰는 모델과 별도의 프로필을 지정해도 RP 연결은 바뀌지 않습니다.",
            "Using a separate collection profile does not change the roleplay connection."
          ]
        },
        {
          "kind": "option",
          "label": [
            "검증 AI",
            "Verification AI"
          ],
          "body": [
            "요약 검증을 켠 경우 고급 설정의 요약 검증 AI도 따로 지정할 수 있습니다. 검증 AI를 바꿔도 첫 수집 AI는 그대로입니다.",
            "When verification is enabled, set its AI separately in Advanced settings. It does not replace the initial collection AI."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "요약 검증 및 재시도",
        "Summary verification and retry"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "기본값은 꺼짐입니다.",
            "Off by default."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "큰 누락이나 왜곡을 점검하며 AI 요청이 최대 한 번 더 발생할 수 있어요.",
            "Checks substantial omissions or distortions and may add up to one AI request."
          ]
        }
      ]
    }
  ],
  "prompts": [
    {
      "icon": "✍️",
      "title": [
        "처음에는 디폴트로 시작하세요",
        "Start with Default"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "디폴트",
            "Default"
          ],
          "body": [
            "Scene 분량 제한 없음",
            "no Scene word limit."
          ]
        },
        {
          "kind": "option",
          "label": [
            "밀도형",
            "Dense"
          ],
          "body": [
            "목표 520단어. 상세한 대사, 감정과 사건의 맥락을 남기고 싶을 때.",
            "target 520 words. Keep rich dialogue, emotional and causal details."
          ]
        },
        {
          "kind": "option",
          "label": [
            "압축형",
            "Compact"
          ],
          "body": [
            "목표 320단어. 사건의 핵심 전환과 중요한 대사를 간결하게 남길 때.",
            "target 320 words. Condense prose while preserving turning points and key lines."
          ]
        },
        {
          "kind": "option",
          "label": [
            "핵심형",
            "Essential"
          ],
          "body": [
            "목표 170단어. 원인, 선택, 결과와 다음 장면에 필요한 핵심을 남길 때.",
            "target 170 words. Focus on causes, choices, outcomes and continuity."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "내 프롬프트 만들기",
        "Custom prompts"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "설정의 프롬프트 관리, 요약·사이드 옆 편집 아이콘, 기억 정비소의 이번 작업 옆 아이콘은 같은 창을 엽니다. 어느 경로로 들어가도 요약·사이드·압축·병합·분할 탭과 각 탭의 저장된 프롬프트를 볼 수 있어요.",
            "Open Prompt manager from settings, the edit icon beside Summary or Side, or This run in Memory Workshop. All five tabs and their saved presets are available from each entry point."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "기본 프롬프트를 복제한 뒤 수정하고 저장할 수 있습니다.",
            "Duplicate a built-in prompt, edit it, then save."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "라이브러리에서 전체 보기, 복제, 수정, 저장, 이름 변경과 호환 JSON 가져오기 / 내보내기를 지원합니다.",
            "The prompt library supports full view, duplicate, edit, save, rename, and compatible JSON import/export."
          ]
        }
      ]
    },
    {
      "icon": "⛶",
      "title": [
        "크게 보기와 저장",
        "Expand and save"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "작성 지침에서 원하는 내용을 적으세요. 압축의 {{keep_percent}}와 {{target_chars}}는 유지할 비율과 목표 글자 수로, 병합·분할의 {{scene_count}}는 원본 Scene 수로 바뀝니다.",
            "In Instructions, use {{keep_percent}} and {{target_chars}} for the compression percentage and character target. {{scene_count}} gives the source Scene count for merging and splitting."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "응답 형식은 사이드의 사용자 사본에서만 수정할 수 있어요. 사이드는 응답 형식 옆 ⛶로 바로 열 수 있습니다. 나머지 탭은 결과를 읽는 데 필요한 형식을 보여줍니다.",
            "Only a custom Side copy has an editable response format. Open it directly with ⛶ beside the format. Other tabs show the required format for reference."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "전체 프롬프트는 예시 데이터로 조립한 읽기 전용 화면입니다. 실제 대화를 읽거나 AI를 호출하지 않아요. 확대 창에서 적용한 뒤 원래 편집기에서 저장하세요. 취소하면 확대 창에서 고친 내용만 버립니다.",
            "Full prompt is a read-only sample assembled without reading your chat or calling AI. Apply changes, then save in the original editor. Cancel discards only changes made in the expanded view."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "정비소의 이번 작업에서 선택한 프롬프트는 기본값을 바꾸지 않습니다. 설명서에는 기본 프롬프트와 이 페이지에서 만든 사본만 표시합니다. 응답 구조와 전체 조합은 축약 예시입니다. 사본은 새로고침하면 초기화됩니다.",
            "This run leaves the Workshop default unchanged. The guide lists built-ins and practice copies only. Sample schemas and full previews are abbreviated. Practice copies reset on reload."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "분량은 어떻게 계산하나요?",
        "How is length measured?"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "Scene 하나당 영어 단어 수를 기준으로 계산합니다. Timeline, Result, 키워드와 Nexus는 제외해요.",
            "The target counts English words in each Scene, excluding Timeline, Result, keywords and Nexus."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "목표를 넘겨도 강제로 자르거나 AI를 다시 호출하지 않습니다.",
            "Exceeding the target does not trigger forced truncation or another AI request."
          ]
        }
      ]
    }
  ],
  "injection": [
    {
      "icon": "🧲",
      "title": [
        "네 가지 방식",
        "Four recall modes"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "🔵 상시",
            "🔵 Always-on"
          ],
          "body": [
            "매번 RP가 읽도록 설정합니다.",
            "makes the record available on every turn."
          ]
        },
        {
          "kind": "option",
          "label": [
            "🔗 벡터",
            "🔗 Vector"
          ],
          "body": [
            "장면과 관련 있는 기억을 검색해 불러옵니다. 실리태번 벡터 저장소를 설정해야 합니다.",
            "retrieves relevant memories; configure SillyTavern’s vector storage."
          ]
        },
        {
          "kind": "option",
          "label": [
            "🟢 키워드",
            "🟢 Keywords"
          ],
          "body": [
            "해당 키워드가 발동할 때 불러옵니다.",
            "activates on matching keywords."
          ]
        },
        {
          "kind": "option",
          "label": [
            "⊘ 미주입",
            "⊘ No injection"
          ],
          "body": [
            "기록은 보관하지만 RP에 주입하지 않습니다.",
            "keeps the record without injecting it into RP."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "신규 항목과 기존 기억",
        "New versus existing memories"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "로어북 준비의 주입 설정은 새로 만드는 기억의 기본값입니다.",
            "Lorebook setup defines recall defaults for new entries."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "이미 저장된 기억을 바꾸려면 기억 정비소의 기억 주입 변경을 사용하세요.",
            "Use Workshop’s Change memory injection to change saved entries."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "월드인포나 정비소에서 직접 지정한 방식은 자동 규칙보다 우선하며 다음 수집에도 유지됩니다.",
            "Manual changes in World Info or Workshop override automatic defaults and persist through subsequent collections."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "역할별 기본 주입 방식",
        "Default recall by role"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "Core",
            "Core"
          ],
          "body": [
            "기본 상시 주입. 전체 400~600단어가 목표입니다.",
            "Always-on by default; target 400–600 words total."
          ]
        },
        {
          "kind": "option",
          "label": [
            "Current",
            "Current"
          ],
          "body": [
            "기본 상시 주입. 전체 200~350단어가 목표입니다.",
            "Always-on by default; target 200–350 words total."
          ]
        },
        {
          "kind": "option",
          "label": [
            "Anchor / NPC",
            "Anchor / NPC"
          ],
          "body": [
            "신규 설치 시 키워드로 불러옵니다. NPC는 전용 로어북을 연결한 경우에 사용합니다.",
            "New installs use keywords. NPC records require a linked NPC lorebook."
          ]
        },
        {
          "kind": "option",
          "label": [
            "Memory",
            "Memory"
          ],
          "body": [
            "신규 설치 시 최근 완료 Scene 3개는 상시 주입하고, 이전 Scene은 키워드로 불러옵니다. 최근 Scene도 수집할 때 키워드를 함께 요청합니다. 업데이트해도 기존 설정과 로어북은 유지됩니다.",
            "On new installs, the latest three completed Scenes are always on. Older Scenes use keywords. Collection requests keywords even for recent Scenes. Updates keep your existing settings and lorebooks."
          ]
        }
      ]
    }
  ],
  "mini": [
    {
      "icon": "📖",
      "title": [
        "다섯 버튼의 차이",
        "Five shortcuts"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "📕 기억 수집",
            "📕 Collect memories"
          ],
          "body": [
            "아직 수집하지 않은 완료 사건을 모읍니다.",
            "collect completed, uncollected events."
          ]
        },
        {
          "kind": "option",
          "label": [
            "🗓️ 구간 수집",
            "🗓️ Collect a range"
          ],
          "body": [
            "특정 메시지 범위나 표시한 장면만 수집합니다.",
            "collect a selected message range or marked scene."
          ]
        },
        {
          "kind": "option",
          "label": [
            "📔 사이드 프롬프트",
            "📔 Side Prompts"
          ],
          "body": [
            "일기나 명대사를 기억 수집과 별도로 실행합니다.",
            "run diaries or quotes separately."
          ]
        },
        {
          "kind": "option",
          "label": [
            "📍 수집 시작점 지정",
            "📍 Set collection start"
          ],
          "body": [
            "이후 일반 수집이 시작할 메시지를 정합니다.",
            "choose where ordinary collection begins."
          ]
        },
        {
          "kind": "option",
          "label": [
            "↩️ 수집 시작점 해제",
            "↩️ Clear collection start"
          ],
          "body": [
            "수동 지정한 시작점만 초기화합니다.",
            "remove only the manually set starting point."
          ]
        }
      ]
    }
  ],
  "collect": [
    {
      "icon": "📋",
      "title": [
        "일반 수집 순서",
        "Ordinary collection"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "1. 설정 확인",
            "1. Check settings"
          ],
          "body": [
            "수집 범위, 수집 AI, 요약 프롬프트, 저장 대상과 Hide를 확인합니다.",
            "Check range, AI, summary prompt, destination and Hide."
          ]
        },
        {
          "kind": "option",
          "label": [
            "2. 요청 입력",
            "2. Add instruction"
          ],
          "body": [
            "이번 수집에만 적용할 요청이 있다면 입력합니다.",
            "Add a one-time instruction if needed."
          ]
        },
        {
          "kind": "option",
          "label": [
            "3. 수집 및 저장",
            "3. Collect and save"
          ],
          "body": [
            "수집을 시작하고 결과를 검토한 뒤 저장하거나 취소합니다.",
            "Start collection, review the result, then save or cancel."
          ]
        },
        {
          "kind": "option",
          "label": [
            "명령어",
            "Command"
          ],
          "body": [
            "입력창에 /sloth_mb-nextmemory를 입력해도 같은 기능을 열 수 있습니다.",
            "Use /sloth_mb-nextmemory to open the same function."
          ]
        }
      ]
    }
  ],
  "range": [
    {
      "icon": "🗓️",
      "title": [
        "특정 사건만 수집하고 싶을 때",
        "Collect only a specific event"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "💡 예시",
            "💡 Example"
          ],
          "body": [
            "예: 메시지 120번부터 145번까지가 화해하는 장면이라면 120-145를 입력하세요.",
            "Example: if messages 120 through 145 contain a reconciliation, enter 120-145."
          ]
        },
        {
          "kind": "option",
          "label": [
            "수집 대상",
            "Eligible range"
          ],
          "body": [
            "이미 수집한 메시지는 제외됩니다. 표시해 둔 장면도 선택할 수 있습니다.",
            "Already collected messages are excluded. You can also use marked scenes."
          ]
        },
        {
          "kind": "option",
          "label": [
            "명령어",
            "Command"
          ],
          "body": [
            "명령어: /sloth_mb-scenememory 120-145",
            "Command: /sloth_mb-scenememory 120-145"
          ]
        }
      ]
    }
  ],
  "progress": [
    {
      "icon": "⏳",
      "title": [
        "작업 중에는",
        "While collecting"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "원문 준비",
            "Source preparation"
          ],
          "body": [
            "원문 준비 화면은 AI 요청 직전에 닫힙니다.",
            "The source-preparation window closes just before the AI request."
          ]
        },
        {
          "kind": "option",
          "label": [
            "진행 확인",
            "Progress"
          ],
          "body": [
            "챗탑바나 미니 메뉴에서 작업 상태를 확인할 수 있습니다.",
            "Check progress in the chat top bar or mini menu."
          ]
        },
        {
          "kind": "option",
          "label": [
            "취소 / 완료",
            "Cancel / complete"
          ],
          "body": [
            "저장이 시작되기 전까지는 취소할 수 있습니다. 수집이 끝나면 결과 확인 창을 엽니다.",
            "Cancel before saving begins. Open the review after generation finishes."
          ]
        }
      ]
    }
  ],
  "review": [
    {
      "icon": "✅",
      "title": [
        "결과 확인과 저장",
        "Review and save"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "1. 기억 확인",
            "1. Review"
          ],
          "body": [
            "새 Scene과 Nexus 변경을 제목별로 펼쳐 읽습니다. 보류된 Nexus 제안은 사유와 본문을 확인할 수 있으며, 승인하면 정상 항목만 로어북에 저장됩니다.",
            "Expand new Scenes and Nexus updates by title. Held proposals show the reason and proposed text. Approval saves only valid items to the lorebooks."
          ]
        },
        {
          "kind": "option",
          "label": [
            "2. 번역",
            "2. Translate"
          ],
          "body": [
            "번역 버튼으로 번역문을 확인할 수 있습니다. 일반 수집은 검토 후 저장 / 취소하는 방식이며 별도 본문 편집 단계는 없습니다.",
            "Use translation to inspect the text. Ordinary collection has save/cancel review, not a separate body-edit stage."
          ]
        },
        {
          "kind": "option",
          "label": [
            "3. 저장",
            "3. Save"
          ],
          "body": [
            "원문을 숨긴 뒤에도 같은 채팅의 기억 정비소에서 보류된 Nexus 제안을 열 수 있습니다. 첫 수집에서 책이 만들어지지 않았다면 메모리북 첫 화면에서 여세요. 기존 항목을 고르거나 새 항목의 종류를 직접 선택하고 본문을 확인한 뒤 저장하세요. 새 책이 필요하면 저장할 때 Nexus와 Memory를 함께 만듭니다. 번역 아이콘은 열람용이며 원문이 저장됩니다. 다시 수집하지 않고 제안만 삭제할 수도 있습니다.",
            "Open Held Nexus proposals in Memory Workshop in the same chat, even after hiding the messages. If the first collection created no books, open the proposals from the Memory Books home screen. Choose an existing entry or explicitly select a new entry type, review the full text and save. If needed, saving creates both Nexus and Memory books. The translation icon is for reading only. Saving uses the original text. You can also discard the proposal without collecting again."
          ]
        },
        {
          "kind": "option",
          "label": [
            "취소",
            "Cancel"
          ],
          "body": [
            "수집을 취소하면 새 기억을 저장하지 않고 원문도 숨기지 않습니다. 실패 안내가 나오면 사유를 확인하고 다시 수집할 수 있습니다.",
            "Cancelling saves no new memories and hides no source messages. Check failure guidance before trying again."
          ]
        }
      ]
    },
    {
      "icon": "🌐",
      "title": [
        "번역 중 숫자가 뜻하는 것",
        "Reading translation progress"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "기본 AI는 첫 요청에서 ‘번역 중…’을 표시합니다. 일부만 성공하면 읽을 수 있는 번역부터 보여주고 ‘번역 보정 중 (n/m)’으로 빠진 부분만 다시 처리합니다. 실패한 부분은 원문으로 남습니다.",
            "AI starts with “Translating…”. If only part succeeds, available translations appear first. “Correcting translation (n/m)” tracks recovery of missing text. Unresolved items keep their originals."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "Google은 ‘번역 중 (n/m)’으로 표시합니다. n은 번역이 끝난 서로 다른 원문 수이고 m은 전체 대상 수입니다. 여러 항목이 함께 끝나면 숫자가 한 번에 올라갑니다.",
            "Google displays “Translating (n/m)”. The count tracks completed distinct texts out of the total. Several can finish together, so the count can jump."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "Hide와 미수집은 다른 값이에요",
        "Hide and uncollected are different"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "Hide",
            "Hide"
          ],
          "body": [
            "저장한 원문을 RP AI에서 숨기는 기능입니다. 채팅을 삭제하지 않아요.",
            "Hides saved source from the RP AI without deleting messages."
          ]
        },
        {
          "kind": "option",
          "label": [
            "미수집",
            "Uncollected"
          ],
          "body": [
            "아직 수집되지 않은 메시지 수이며 Hide 여부와는 별개입니다.",
            "The count of messages not yet collected; independent of Hide."
          ]
        },
        {
          "kind": "option",
          "label": [
            "미완결 사건",
            "Unfinished events"
          ],
          "body": [
            "미완결로 판정된 사건의 원문은 채팅에 남습니다. 완료 사건과 같은 메시지를 사용했더라도 Hide하지 않고 다음 수집 대상으로 남겨 둡니다.",
            "Messages classified as unfinished are not hidden by collection and remain eligible for the next collection, even when they overlap a completed event."
          ]
        }
      ]
    }
  ],
  "start": [
    {
      "icon": "💡",
      "title": [
        "120번부터 시작하고 싶다면",
        "Start from message 120"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "120번부터",
            "Start at 120"
          ],
          "body": [
            "수집 시작점 지정에서 120번을 입력합니다. 명령어로는 /sloth_mb-set-highest 119입니다.",
            "Set the collection start to 120. The equivalent command is /sloth_mb-set-highest 119."
          ]
        },
        {
          "kind": "option",
          "label": [
            "앞부분 메시지",
            "Earlier messages"
          ],
          "body": [
            "앞의 0~119번 메시지는 수집 완료로 기록되거나 숨겨지지 않습니다.",
            "Messages 0–119 are not marked collected or hidden."
          ]
        },
        {
          "kind": "option",
          "label": [
            "0번부터",
            "Start at 0"
          ],
          "body": [
            "0번부터 시작을 직접 지정하려면 /sloth_mb-set-highest -1을 사용합니다.",
            "Use /sloth_mb-set-highest -1 to explicitly start at 0."
          ]
        },
        {
          "kind": "option",
          "label": [
            "시작점 해제",
            "Clear override"
          ],
          "body": [
            "수집 시작점 해제 또는 /sloth_mb-set-highest none은 수동 지정만 없애며 저장한 기억과 실제 수집 이력은 유지합니다.",
            "Clear the start or use /sloth_mb-set-highest none to remove only that manual override; saved memories and collection history stay intact."
          ]
        }
      ]
    }
  ],
  "auto": [
    {
      "icon": "⏰",
      "title": [
        "자동 수집을 쓰기 전에",
        "Before enabling auto collection"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "처음에는 수동 수집으로 결과가 원하는 방식으로 저장되는지 확인하는 것을 추천합니다.",
            "Try manual collection first to check that results match your preferences."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "자동 수집에서도 /hide 처리와 남길 최근 수집 메시지 수가 적용됩니다.",
            "Auto collection uses the same Hide and retained-recent-message settings."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "실패하거나 검증되지 않은 메시지는 숨기지 않습니다.",
            "Failed or unverified messages are not hidden."
          ]
        }
      ]
    },
    {
      "icon": "⚙️",
      "title": [
        "자동 수집의 기본값",
        "Auto collection defaults"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "자동 수집",
            "Automatic collection"
          ],
          "body": [
            "꺼짐",
            "off"
          ]
        },
        {
          "kind": "option",
          "label": [
            "토큰 기준",
            "Token threshold"
          ],
          "body": [
            "40,000토큰",
            "40,000"
          ]
        },
        {
          "kind": "option",
          "label": [
            "메시지 기준",
            "Message threshold"
          ],
          "body": [
            "50개",
            "50"
          ]
        },
        {
          "kind": "option",
          "label": [
            "실행 시점",
            "When it runs"
          ],
          "body": [
            "두 기억 책이 연결된 채팅에서 답변이 끝난 뒤 수집합니다. 저장이 확인된 메시지만 Hide합니다.",
            "Runs after a reply in a chat with both books connected. Only verified saved messages are hidden."
          ]
        }
      ]
    }
  ],
  "side-config": [
    {
      "icon": "📔",
      "title": [
        "내장 사이드 프롬프트",
        "Built-in Side Prompts"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "📔 Diary",
            "📔 Diary"
          ],
          "body": [
            "캐릭터가 쓴 일기를 따로 모읍니다.",
            "collect the character’s journal."
          ]
        },
        {
          "kind": "option",
          "label": [
            "💬 Memorable Quotes",
            "💬 Memorable Quotes"
          ],
          "body": [
            "실제 대사를 명대사 모음으로 기록합니다.",
            "collect memorable lines actually spoken."
          ]
        },
        {
          "kind": "option",
          "label": [
            "저장처 지정",
            "Destination"
          ],
          "body": [
            "원하는 프롬프트를 고르고 저장할 책과 주입 방식을 지정하세요. 필요하면 슬롯이나 사용자 프롬프트를 추가할 수 있습니다.",
            "Choose a prompt, destination and recall mode. Add custom prompts or slots as needed."
          ]
        },
        {
          "kind": "option",
          "label": [
            "주입 방식",
            "Recall mode"
          ],
          "body": [
            "기본 미주입이며 상시, 벡터, 키워드도 고를 수 있습니다. 생성한 전용 책은 다음 실행부터 저장처가 됩니다.",
            "No injection is the default. Always-on, vector and keywords are also available. A newly created destination is reused next time."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "언제 실행할까요?",
        "When do Side Prompts run?"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "체크 + 간격 0",
            "Checked, interval 0"
          ],
          "body": [
            "항목을 체크하고 자동 갱신 간격을 0으로 두면 수동 기억 수집과 함께 실행됩니다.",
            "Checked with interval 0 runs alongside manual collection."
          ]
        },
        {
          "kind": "option",
          "label": [
            "자동 갱신 간격",
            "Automatic interval"
          ],
          "body": [
            "간격을 지정하면 일반 자동 수집이 꺼져도 해당 프롬프트가 자동 실행됩니다.",
            "With an interval set, the prompt can run automatically even when ordinary auto collection is off."
          ]
        },
        {
          "kind": "option",
          "label": [
            "일반 자동 수집",
            "Ordinary auto collection"
          ],
          "body": [
            "일반 자동 기억 수집 자체는 사이드 프롬프트를 후속 실행하지 않습니다.",
            "Ordinary automatic memory collection does not run Side Prompts afterward."
          ]
        }
      ]
    }
  ],
  "side-run": [
    {
      "icon": "▶️",
      "title": [
        "이번에만 실행하기",
        "Run once"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "1. 열기",
            "1. Open"
          ],
          "body": [
            "미니 메뉴 또는 기본 화면에서 사이드 프롬프트를 엽니다.",
            "Open Side Prompts from the main screen or mini menu."
          ]
        },
        {
          "kind": "option",
          "label": [
            "2. 범위 지정",
            "2. Select source"
          ],
          "body": [
            "채팅 범위 또는 저장된 Scene을 선택합니다.",
            "Select a chat range or saved Scene."
          ]
        },
        {
          "kind": "option",
          "label": [
            "3. 프롬프트 선택",
            "3. Select prompts"
          ],
          "body": [
            "이번에 실행할 프롬프트만 체크하세요. 저장처가 지정되어 있다면 평소 체크 여부와 상관없이 선택할 수 있습니다.",
            "Check only prompts you want this time. Configured destinations are available regardless of their usual checkbox."
          ]
        },
        {
          "kind": "option",
          "label": [
            "수집 범위 / Hide",
            "Range / Hide"
          ],
          "body": [
            "숨긴 메시지도 읽을 수 있으며 이번 실행으로 일반 수집 범위나 Hide는 바뀌지 않습니다.",
            "Hidden messages can be read. A standalone run does not change collection ranges or Hide."
          ]
        }
      ]
    }
  ],
  "side-review": [
    {
      "icon": "📝",
      "title": [
        "일기 초안이 마음에 들지 않는다면",
        "If a diary draft needs editing"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "초안 편집",
            "Edit draft"
          ],
          "body": [
            "원문 또는 번역문을 펼쳐 확인하고 편집할 수 있습니다.",
            "Inspect and edit either the original or translated draft."
          ]
        },
        {
          "kind": "option",
          "label": [
            "키워드",
            "Keywords"
          ],
          "body": [
            "키워드 주입을 사용한다면 저장 전 검토 화면에서 키워드도 수정합니다.",
            "If using keyword recall, edit keywords in the review."
          ]
        },
        {
          "kind": "option",
          "label": [
            "선택 저장",
            "Save selected"
          ],
          "body": [
            "저장할 초안만 선택하세요. 변경된 번역 문단만 역번역하며 실패하면 편집 내용을 유지하고 저장하지 않습니다.",
            "Select only drafts to save. Changed translated paragraphs are translated back; failure keeps edits without saving."
          ]
        }
      ]
    }
  ],
  "npc": [
    {
      "icon": "👥",
      "title": [
        "이미 있는 NPC 책 연결하기",
        "Link an existing NPC book"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "사이드 프롬프트 아래 NPC 관리 (선택)에서 기존 로어북을 지정합니다.",
            "Choose an existing book in NPC management below Side Prompts."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "자동 연동을 켜면 지정과 해제가 추가 로어북 목록에도 반영됩니다.",
            "When auto-link is enabled, linking or unlinking updates the additional lorebook list."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "다른 채팅이나 사이드 프롬프트가 사용 중인 책은 연결을 유지합니다.",
            "Books used by another chat or Side Prompt remain linked."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "연결을 해제해도 로어북 파일과 항목은 삭제하지 않습니다.",
            "Unlinking does not delete files or entries."
          ]
        }
      ]
    }
  ],
  "npc-review": [
    {
      "icon": "💡",
      "title": [
        "인물별로 정리하고 싶다면",
        "Organize people separately"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "NPC 정리",
            "Organize NPCs"
          ],
          "body": [
            "기억 정비소 → NPC 정리에서 기존 책 또는 새 로어북 이름과 주입 방식을 선택합니다.",
            "Open Workshop → Organize NPCs and choose an existing or new book plus recall mode."
          ]
        },
        {
          "kind": "option",
          "label": [
            "분석 여부",
            "Analysis"
          ],
          "body": [
            "개별 NPC 기록은 AI 없이 복사할 수 있습니다. 여러 인물이 섞인 항목은 분석에 동의한 뒤 분리 제안을 확인하세요.",
            "Individual NPC records can be copied without AI; mixed-person entries require consent and review of separation proposals."
          ]
        },
        {
          "kind": "option",
          "label": [
            "원본 보존",
            "Preserve original"
          ],
          "body": [
            "원본은 보존하고 검증된 활성 복사본만 현재 서사에서 중복 주입을 대신합니다.",
            "Originals are preserved; only verified active copies replace duplicate injection."
          ]
        },
        {
          "kind": "option",
          "label": [
            "이후 갱신",
            "Later updates"
          ],
          "body": [
            "이후에는 NPC 관리의 자동 실행 또는 사이드 프롬프트 단독 실행창의 NPC 기록으로 갱신할 수 있습니다.",
            "For later updates, use NPC automatic execution or the NPC records option in the standalone Side Prompt window."
          ]
        },
        {
          "kind": "option",
          "label": [
            "일반 기억 수집",
            "Ordinary collection"
          ],
          "body": [
            "일반 기억 수집에서는 NPC 로어북을 자동 생성하지 않습니다.",
            "Ordinary memory collection does not automatically create NPC books."
          ]
        }
      ]
    }
  ],
  "workshop": [
    {
      "icon": "🛠️",
      "title": [
        "어떤 기능을 누르면 될까요?",
        "Which function should I choose?"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "🔎 기억 개요",
            "🔎 Memory overview"
          ],
          "body": [
            "기억이 얼마나 쌓였는지 확인",
            "Inspect accumulated memories."
          ]
        },
        {
          "kind": "option",
          "label": [
            "🧹 Nexus 분석 및 정리",
            "🧹 Nexus cleanup"
          ],
          "body": [
            "중복되거나 충돌하는 관계·설정 정리",
            "Clean duplicates or contradictions."
          ]
        },
        {
          "kind": "option",
          "label": [
            "🪄 기억 조작",
            "🪄 Memory revision"
          ],
          "body": [
            "이야기 설정 변경, 없던 사건 추가, 타임스킵",
            "Revise canon, insert events or time skip."
          ]
        },
        {
          "kind": "option",
          "label": [
            "✂️ Scene 정비",
            "✂️ Scene maintenance"
          ],
          "body": [
            "완료 사건을 합치거나 나누거나 짧게 만들기",
            "Merge, split or shorten completed events."
          ]
        },
        {
          "kind": "option",
          "label": [
            "키워드 정비",
            "Keyword maintenance"
          ],
          "body": [
            "기억 종류와 항목을 선택해 키워드를 생성하거나 청소하거나 삭제합니다. 적용 전 변경 내용을 확인하세요.",
            "Choose memory types and entries to generate, clean up or delete keywords. Review changes before applying them."
          ]
        },
        {
          "kind": "option",
          "label": [
            "보류된 Nexus 제안",
            "Held Nexus proposals"
          ],
          "body": [
            "보류된 제안이 있을 때만 나타납니다. 기존 기억을 수정하거나 새 항목으로 저장할 수 있습니다. 필요 없는 제안은 폐기하세요.",
            "Appears only when a proposal is held. Update an existing memory or save it as a new entry. Discard proposals you do not need."
          ]
        },
        {
          "kind": "option",
          "label": [
            "🗂️ 기억 주입 변경",
            "🗂️ Change recall"
          ],
          "body": [
            "기억이 RP에 들어오는 방식 변경",
            "Change recall behavior."
          ]
        },
        {
          "kind": "option",
          "label": [
            "↩️ 되돌리기",
            "↩️ Undo"
          ],
          "body": [
            "방금 수집하거나 정비한 결과 복원",
            "Restore collection or maintenance changes."
          ]
        },
        {
          "kind": "option",
          "label": [
            "📝 요약 건너뛸 구간",
            "📝 Skip ranges"
          ],
          "body": [
            "이미 저장한 원문을 다시 수집하지 않기",
            "Avoid collecting preserved source ranges again."
          ]
        }
      ]
    },
    {
      "icon": "🔑",
      "title": [
        "키워드 정비",
        "Keyword maintenance"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "키워드 생성",
            "Generate keywords"
          ],
          "body": [
            "자동 탐색은 기본 키워드가 없는 기억만 고릅니다. 기존 키워드를 다시 만들려면 직접 선택을 사용하세요.",
            "Automatic selection finds memories without primary keywords. Choose manual selection to regenerate existing keywords."
          ]
        },
        {
          "kind": "option",
          "label": [
            "키워드 청소",
            "Clean up keywords"
          ],
          "body": [
            "기본 청소는 빈값과 중복을 정리합니다. 표현의 의미까지 검토하려면 AI 검토를 선택하세요.",
            "Basic cleanup removes empty values and duplicates. Enable AI review to check relevance and suggest replacements."
          ]
        },
        {
          "kind": "option",
          "label": [
            "키워드 삭제",
            "Delete keywords"
          ],
          "body": [
            "삭제할 키워드를 선택하세요. 보조 키워드를 지우면 발동 조건이 바뀌고, 기본 키워드를 모두 지우면 키워드로 호출되지 않을 수 있습니다.",
            "Select the keywords to remove. Removing secondary keywords can change activation conditions. Without primary keywords, keyword recall may stop working."
          ]
        },
        {
          "kind": "option",
          "label": [
            "검토와 저장",
            "Review and save"
          ],
          "body": [
            "생성과 청소 제안은 원문에서 한 줄에 하나씩 수정하세요. 제안 번역은 열람용입니다. 선택한 변경만 적용되며 주입 방식은 유지됩니다.",
            "Edit proposed keywords in the original view, one per line. Proposal translations are read-only. Only approved changes are saved. Injection modes stay the same."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "정비 중에는",
        "While working"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "Sloth 기본 화면의 현재 기억 옆에서 기억 정비소를 엽니다.",
            "Open Workshop beside Current memories on the Sloth home screen."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "AI 작업 중 창을 닫을 수 있고 완료 후 변경안을 검토합니다. 뒤로 버튼으로 정비소 메뉴로 돌아갑니다.",
            "You can close Workshop during an AI job and review results afterward. Back returns to the Workshop menu."
          ]
        }
      ]
    }
  ],
  "overview": [
    {
      "icon": "🔎",
      "title": [
        "읽기 전용 화면",
        "Read-only"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "전체 Scene 수와 상시 Scene 수, 역할별 분량과 중복 문단을 확인합니다.",
            "Inspect total and always-on Scenes, role lengths and duplicate paragraphs."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "기억 제목을 펼쳐 저장된 본문과 호환 확장의 저장 번역을 읽을 수 있습니다.",
            "Expand a record to read its text and available stored translations from compatible extensions."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "이 화면에서는 기억을 바꾸지 않습니다. 수정이 필요하면 Nexus 분석 및 정리나 기억 조작을 사용하세요.",
            "This is read-only. Use Nexus cleanup or Memory revision to edit."
          ]
        }
      ]
    }
  ],
  "nexus": [
    {
      "icon": "🧹",
      "title": [
        "중복 또는 앞뒤가 맞지 않는 기억을 발견했다면",
        "If facts are duplicated or contradict each other"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "💡 예시",
            "💡 Example"
          ],
          "body": [
            "예: Core에는 오래된 친구라고 두 번 적혀 있고 Current에는 이미 화해했는데 아직 다투는 중이라고 적혀 있을 때.",
            "Example: Core says they are longtime friends twice, and Current still says they are arguing after reconciliation."
          ]
        },
        {
          "kind": "option",
          "label": [
            "작업 순서",
            "Workflow"
          ],
          "body": [
            "분석 및 정리 → 원하는 제안 체크 → 전체 변경 전후 확인 → 선택한 변경 적용.",
            "Analyze → select proposals → inspect before/after → apply selected changes."
          ]
        },
        {
          "kind": "option",
          "label": [
            "검토와 편집",
            "Review and edit"
          ],
          "body": [
            "수정 대상과 신규 항목을 확인하세요. 제안 번역으로 이유와 근거를 읽고 원문에서 수정할 수 있습니다.",
            "Check the targets and additions. Use Translate proposals to read the reasons and evidence. Edit the original text."
          ]
        },
        {
          "kind": "option",
          "label": [
            "주의할 점",
            "Caution"
          ],
          "body": [
            "Core에서 Anchor로 옮기면 매번 RP에 주입되지 않을 수 있습니다. 확인 필요 항목은 직접 검토하세요.",
            "Moving Core to Anchor can change recall. Inspect items flagged for review yourself."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "무엇을 분석하나요?",
        "Analysis scope"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "지원되는 활성 Nexus 기록을 분석합니다. 보호, 비활성, 아카이브 항목과 채팅 원문은 제외해요.",
            "Analyzes eligible active Nexus records. Protected, inactive, archived records and source chat are excluded."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "검토한 뒤 선택한 변경만 저장합니다.",
            "Only reviewed, selected changes are saved."
          ]
        }
      ]
    }
  ],
  "retcon": [
    {
      "icon": "🪄",
      "title": [
        "이럴 때 기억 조작을 사용하세요",
        "When to use Memory revision"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "기존 설정이나 사건을 수정·제거하거나, 채팅으로 진행하지 않은 사건을 새로 기억에 넣고 싶을 때 사용합니다.",
            "Use revision to change or remove past canon, or add events not played out in chat."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "기억 조작 → 원하는 변경 입력 → 기억 분석하기.",
            "Memory revision → describe the change → Analyze memories."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "아래 세 가지 예시를 버튼으로 입력하고 각각 다른 변경안을 확인해 보세요.",
            "Try the three request examples and inspect their distinct proposals."
          ]
        }
      ]
    },
    {
      "icon": "✏️",
      "title": [
        "설정 수정",
        "Revise facts"
      ],
      "rows": [
        {
          "kind": "quote",
          "body": [
            "“두 사람이 지금까지 한 번도 함께 여행한 적 없는 설정으로 바꿔줘.”",
            "“Change the story so the two have never traveled together.”"
          ]
        },
        {
          "kind": "option",
          "label": [
            "변경 결과",
            "Proposed result"
          ],
          "body": [
            "기존 여행 관련 기억을 수정하거나 해당 사건을 제거하는 제안을 확인합니다.",
            "Inspect revisions or removals of travel-related memories."
          ]
        }
      ]
    },
    {
      "icon": "📜",
      "title": [
        "사건 추가",
        "Add an event"
      ],
      "rows": [
        {
          "kind": "quote",
          "body": [
            "“첫 데이트 전에 함께 생일을 보낸 기억을 추가해줘.”",
            "“Add a memory of celebrating a birthday together before their first date.”"
          ]
        },
        {
          "kind": "option",
          "label": [
            "변경 결과",
            "Proposed result"
          ],
          "body": [
            "기존 사건 순서 사이에 새 생일 Scene을 추가하고 관련 관계나 앵커 기억을 갱신하는 제안을 확인합니다.",
            "Inspect a new birthday Scene in the correct chronology and related relationship or Anchor updates."
          ]
        }
      ]
    },
    {
      "icon": "⏩",
      "title": [
        "타임스킵",
        "Time skip"
      ],
      "rows": [
        {
          "kind": "quote",
          "body": [
            "“앞으로 5년간 두 사람이 연애를 이어가고, 각자의 직업을 갖고 동거를 시작한 기억을 만들어줘. 그 사이의 중요한 사건은 자연스럽게 구성해줘.”",
            "“Create memories of the next five years: they continue dating, start their careers and move in together. Naturally fill in the important events in between.”"
          ]
        },
        {
          "kind": "option",
          "label": [
            "변경 결과",
            "Proposed result"
          ],
          "body": [
            "5년 사이의 중요한 완료 사건과 마지막 현재 상태를 제안받습니다.",
            "Review completed events during the time skip and the final continuity."
          ]
        },
        {
          "kind": "option",
          "label": [
            "이어서 RP",
            "Continue RP"
          ],
          "body": [
            "적용한 뒤에는 같은 로어북을 연결한 새 채팅에서 이어가세요.",
            "After applying, continue in a new chat connected to the same books."
          ]
        }
      ]
    }
  ],
  "retcon-review": [
    {
      "icon": "📋",
      "title": [
        "변경안 검토하는 순서",
        "How to review"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "1. 펼치기",
            "1. Expand"
          ],
          "body": [
            "기억 제목을 눌러 변경 이유 / 이전 / 이후를 펼칩니다.",
            "Expand each memory to read reason, before and after."
          ]
        },
        {
          "kind": "option",
          "label": [
            "2. 번역 / 편집",
            "2. Translate / edit"
          ],
          "body": [
            "제안 번역을 누르면 변경 이유와 전후 본문을 함께 볼 수 있습니다. 수정하려면 원문으로 돌아가세요.",
            "Use Translate proposals to read reasons and before-and-after text together. Switch to Original to edit."
          ]
        },
        {
          "kind": "option",
          "label": [
            "3. 선택",
            "3. Select"
          ],
          "body": [
            "체크박스로 반영할 기억만 선택합니다. 모두 선택도 가능합니다.",
            "Select only the changes you want. Select all is also available."
          ]
        },
        {
          "kind": "option",
          "label": [
            "4. 적용",
            "4. Apply"
          ],
          "body": [
            "선택한 변경 N개 적용을 누르면 선택한 변경만 저장됩니다. 선택하지 않은 기억과 채팅 원문은 그대로 남습니다.",
            "Apply the selected N changes. Unselected memories and chat source stay intact."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "어디까지 바뀔까요?",
        "What can change?"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "분석 대상",
            "Analysis scope"
          ],
          "body": [
            "지원되는 활성 Nexus, Memory와 연결 NPC만 분석합니다. 보호, 비활성, 특수, 아카이브 및 채팅 원문은 제외합니다.",
            "Analysis covers supported active Nexus, Memory and linked NPC entries. Protected, inactive, special, archived and chat-source records are excluded."
          ]
        },
        {
          "kind": "option",
          "label": [
            "유지할 내용",
            "Unchanged data"
          ],
          "body": [
            "관련 없는 기억, 키워드와 활성화 설정은 유지합니다. 모든 관련 기억을 찾아낸다는 보장은 없으므로 제안을 확인하세요.",
            "Unrelated memories, keywords and activation settings stay intact. Review proposals because finding all relevant memories is not guaranteed."
          ]
        },
        {
          "kind": "option",
          "label": [
            "제안 번역",
            "Translate proposals"
          ],
          "body": [
            "번역은 열람용입니다. 원문으로 돌아가 내용을 수정할 수 있습니다. 번역을 보면서 승인해도 원문이 저장됩니다.",
            "Translations are read-only. Switch to Original to edit. Approval always saves the original proposal with your edits."
          ]
        },
        {
          "kind": "option",
          "label": [
            "이후 갱신",
            "Later updates"
          ],
          "body": [
            "수정된 기억은 이후 일반 수집에 따라 다시 갱신될 수 있습니다. Jev 없이도 사용할 수 있습니다.",
            "Revised memories can be updated by later collection. Jev is not required."
          ]
        },
        {
          "kind": "option",
          "label": [
            "시간 순서",
            "Story order"
          ],
          "body": [
            "새 Scene은 이야기의 시간 순서에 맞게 추가됩니다.",
            "New Scenes are inserted in story order."
          ]
        }
      ]
    }
  ],
  "scene-merge": [
    {
      "icon": "💡",
      "title": [
        "예: 다툰 사건과 화해한 사건",
        "Example: argument and reconciliation"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "자동 탐색은 하나의 사건으로 이어지는 후보를 찾습니다. 판단 근거를 펼쳐 보고 겹치지 않는 후보를 선택하세요. 직접 선택은 서로 다른 사건도 합칠 수 있습니다. Scene 2~16개를 고르면 한 번의 AI 요청으로 선택한 기억 전체를 시간순으로 재구성합니다. 서로 다른 사건은 문단을 나누어 하나의 Scene에 정리합니다. 초안을 검토하고 필요한 부분을 수정한 뒤 저장하세요.",
            "Automatic discovery looks for parts of one incident. Review the evidence and select groups that do not overlap. Manual selection accepts separate events too. Choose 2–16 Scenes to draft one chronological entry in a single AI request. Distinct events are organized into separate paragraphs within the merged Scene. Review and edit the draft before saving."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "판단 이유는 기억과 같은 언어로 작성됩니다. 번역 아이콘을 누르면 접힌 판단 근거와 본문까지 번역합니다. 다시 누르면 원문으로 돌아갑니다. 후보가 없으면 분석 범위와 제외 또는 실패 안내를 확인하세요.",
            "Reasons use the language of your memories. The translation icon also translates collapsed evidence and Scene text. Click it again to view the originals. If there are no candidates, check the scope and any exclusion or failure notices."
          ]
        }
      ]
    }
  ],
  "scene-split": [
    {
      "icon": "💡",
      "title": [
        "예: 한 Scene에 다툼과 사과가 섞였다면",
        "Example: two events in one Scene"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "분할 제안",
            "Split proposal"
          ],
          "body": [
            "서로 다른 사건으로 나눌 제안을 받아 확인합니다.",
            "Request a split and review the distinct events."
          ]
        },
        {
          "kind": "option",
          "label": [
            "가능한 기록",
            "Eligible records"
          ],
          "body": [
            "원문 범위와 순서를 검증할 수 있는 지원 대상 완료 Scene에 사용합니다.",
            "Use supported completed Scenes with verifiable source ranges and order."
          ]
        },
        {
          "kind": "option",
          "label": [
            "원문 범위",
            "Source ranges"
          ],
          "body": [
            "여러 사건이 같은 메시지를 참고할 수 있지만 분할 후 원래 범위 밖의 메시지를 추가하지 않습니다.",
            "Events may share a source message, but splitting cannot add messages outside the original range."
          ]
        }
      ]
    }
  ],
  "scene-shorten": [
    {
      "icon": "💡",
      "title": [
        "예: 유독 길게 저장된 사건 하나",
        "Example: an unusually long event"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "대상 선택",
            "Choose Scene"
          ],
          "body": [
            "Scene을 고른 뒤 남길 분량을 75%, 55%, 35% 중에서 선택하세요. 75%는 세부 정보, 55%는 주요 전개, 35%는 핵심 기억을 우선합니다. 특히 살릴 내용을 지정하고 짧은 초안 만들기를 누르세요.",
            "Select a Scene and choose how much to keep (75%, 55% or 35%). 75% prioritizes detail, 55% the main developments, and 35% essential continuity. Set your priorities and click Make a shorter draft."
          ]
        },
        {
          "kind": "option",
          "label": [
            "AI / 직접 편집",
            "AI / manual edit"
          ],
          "body": [
            "AI는 Scene 부분만 줄이고 사건의 전환에 맞춰 문단을 나눕니다. Timeline과 Result는 그대로 유지합니다. 직접 편집할 때는 Timeline, Scene, Result 전체를 수정할 수 있습니다.",
            "AI shortens only Scene prose, keeping meaningful paragraph breaks. Timeline and Result stay unchanged. Manual editing may change Timeline, Scene and Result."
          ]
        },
        {
          "kind": "option",
          "label": [
            "사용 시점",
            "When to use"
          ],
          "body": [
            "사건 정비는 필요할 때만 사용하세요. 오래됐다고 자동으로 압축하는 기능은 아닙니다.",
            "Use maintenance as needed. Memories are not automatically compressed with age."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "정비한 기억은 어떻게 되나요?",
        "What happens to the original?"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "Scene 정비는 필요할 때만 사용합니다. 병합, 분할, 줄이기 전의 기존 기억은 아카이브에 보존합니다.",
            "Use Scene maintenance only when needed. Original memories from merge, split and shortening are preserved in the archive."
          ]
        }
      ]
    }
  ],
  "inject": [
    {
      "icon": "💡",
      "title": [
        "책이나 역할 전체를 바꾸고 싶다면",
        "Change a whole role"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "역할별 방식",
            "By role"
          ],
          "body": [
            "Nexus / Memory / 연결 NPC의 역할별 주입 아이콘을 눌러 방식을 고릅니다.",
            "Press recall icons in the Nexus, Memory and linked NPC groups."
          ]
        },
        {
          "kind": "option",
          "label": [
            "표시 방식",
            "Display"
          ],
          "body": [
            "여러 방식이 섞여 있으면 함께 표시하고 대상이 없으면 하이픈(-)을 표시합니다.",
            "Mixed modes are shown together; no applicable entries show a dash."
          ]
        },
        {
          "kind": "option",
          "label": [
            "검토 및 저장",
            "Review and save"
          ],
          "body": [
            "변경 내용을 검토한 뒤 저장하세요. 개별 지정한 기억이 있다면 개별 선택이 우선합니다.",
            "Review and save. Individual choices override the corresponding bulk settings."
          ]
        },
        {
          "kind": "option",
          "label": [
            "유지되는 내용",
            "Unchanged data"
          ],
          "body": [
            "저장된 기억의 본문과 신규 항목 기본값은 바뀌지 않습니다.",
            "Stored text and defaults for new entries remain unchanged."
          ]
        }
      ]
    }
  ],
  "individual": [
    {
      "icon": "💡",
      "title": [
        "일부 기억만 다르게 호출하고 싶다면",
        "Change only a few memories"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "더 보기",
            "Show more"
          ],
          "body": [
            "처음에는 책별로 5개가 표시됩니다. 더 보기(+5) 또는 전체 보기를 사용할 수 있습니다.",
            "Initially five entries per book appear; use Show more (+5) or Show all."
          ]
        },
        {
          "kind": "option",
          "label": [
            "전체 선택",
            "Select all"
          ],
          "body": [
            "전체 선택은 아직 화면에 보이지 않는 변경 가능한 항목까지 포함합니다.",
            "Select all includes eligible entries not yet displayed."
          ]
        },
        {
          "kind": "option",
          "label": [
            "키워드",
            "Keywords"
          ],
          "body": [
            "키워드가 없는 개별 기억에 키워드 방식을 지정할 때 입력할 수 있습니다. 역할별 일괄에서는 해당 항목을 건너뜁니다.",
            "Individual keyword changes allow missing keywords to be entered. Bulk role changes skip such entries."
          ]
        }
      ]
    }
  ],
  "undo-collect": [
    {
      "icon": "💡",
      "title": [
        "방금 수집을 취소하고 싶다면",
        "Undo the latest saved collection"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "복원 대상",
            "Restore target"
          ],
          "body": [
            "마지막으로 검증·저장된 수집을 되돌립니다. 수집 되돌리기 확인창에서 승인하거나 취소합니다.",
            "Restore the latest verified saved collection, then confirm or cancel."
          ]
        },
        {
          "kind": "option",
          "label": [
            "원문 복원",
            "Restore source"
          ],
          "body": [
            "그 수집으로 숨긴 원문도 복원합니다. AI 호출은 없습니다.",
            "Messages hidden by that collection are restored without AI."
          ]
        },
        {
          "kind": "option",
          "label": [
            "제한 조건",
            "Restrictions"
          ],
          "body": [
            "최초 설정, 외부 책 변경 또는 저장 확인 실패 등으로 복원이 제한될 수 있습니다.",
            "Initial setup, external book changes or failed verification can restrict restoration."
          ]
        }
      ]
    }
  ],
  "undo-work": [
    {
      "icon": "💡",
      "title": [
        "정비 결과만 되돌리고 싶다면",
        "Undo Workshop changes only"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "이력 확인",
            "History"
          ],
          "body": [
            "작업 이력에서 종류, 날짜와 변경된 책을 확인합니다.",
            "Inspect action type, date and changed books in history."
          ]
        },
        {
          "kind": "option",
          "label": [
            "복원 검토",
            "Review"
          ],
          "body": [
            "복원할 작업을 골라 변경 내용을 검토하고 복원 또는 취소합니다.",
            "Select an operation, review its restoration, then restore or cancel."
          ]
        },
        {
          "kind": "option",
          "label": [
            "기록 저장 실패",
            "Undo-log failure"
          ],
          "body": [
            "되돌리기 기록을 저장할 수 없다면 작업을 취소하거나 기록 없이 저장할지 선택할 수 있습니다.",
            "If an undo record cannot be stored, choose cancellation or saving without guaranteed undo."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "되돌리기 이력",
        "Undo history"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "마지막 수집 되돌리기와 정비 변경 되돌리기는 별개입니다. AI 호출 없이 복원합니다.",
            "Collection rollback and Workshop rollback are separate, with no AI requests."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "최근 최대 12건을 용량 한도 내에서 보관합니다. 이후 책이 달라졌다면 복원이 제한될 수 있어요.",
            "Keeps up to 12 recent changes within the size limit. Later book changes may restrict restoration."
          ]
        }
      ]
    }
  ],
  "skip": [
    {
      "icon": "💡",
      "title": [
        "예: 이미 다른 곳에 요약해 둔 구간",
        "Example: ranges already summarized"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "💡 범위 예시",
            "💡 Example range"
          ],
          "body": [
            "기존 Memory에 0~18번, 22~25번 메시지를 저장했다면 0-18, 22-25를 입력합니다.",
            "If existing Memory preserves messages 0–18 and 22–25, enter 0-18, 22-25."
          ]
        },
        {
          "kind": "option",
          "label": [
            "등록 기준",
            "Registration criteria"
          ],
          "body": [
            "일치하는 구절은 확인을 돕는 단서일 뿐입니다. 실제 저장한 범위만 등록하세요.",
            "Matching text is only a clue; register only ranges actually preserved."
          ]
        },
        {
          "kind": "option",
          "label": [
            "해제",
            "Clear"
          ],
          "body": [
            "빈 칸으로 등록을 해제합니다. 시작점 지정과는 다른 기능입니다.",
            "Clear the field to unregister. This is different from setting a collection start."
          ]
        },
        {
          "kind": "option",
          "label": [
            "바뀌는 범위",
            "Effect"
          ],
          "body": [
            "중복 수집만 방지합니다. 새 기억 생성, Hide 변경, 이전 Scene 회전은 하지 않습니다.",
            "Prevents duplicate collection only; it does not create memories, change Hide, or rotate older Scenes."
          ]
        }
      ]
    }
  ],
  "advanced-ai": [
    {
      "icon": "🤖",
      "title": [
        "AI 설정 각각의 용도",
        "Which AI is used for what?"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "이 채팅 수집 AI 별도 기억",
            "Remember collection AI"
          ],
          "body": [
            "현재 채팅의 수집 모델을 별도로 기억합니다.",
            "keep the current chat’s own collection profile."
          ]
        },
        {
          "kind": "option",
          "label": [
            "요약 검증 AI",
            "Verification AI"
          ],
          "body": [
            "검증 및 재시도를 켠 경우 사용합니다.",
            "used when summary review/retry is enabled."
          ]
        },
        {
          "kind": "option",
          "label": [
            "초안 번역 AI",
            "Draft translation AI"
          ],
          "body": [
            "사이드 프롬프트와 기억 정비소에서 사용합니다. 정비소의 제안 번역은 열람용입니다.",
            "Used for Side Prompts and Workshop. Proposal translations in Workshop are read-only."
          ]
        },
        {
          "kind": "option",
          "label": [
            "기억 정비소 AI",
            "Workshop AI"
          ],
          "body": [
            "Nexus 정리, 기억 조작, Scene 정비, NPC 분석에 사용합니다.",
            "used for Nexus cleanup, revision, Scene maintenance and NPC analysis."
          ]
        }
      ]
    },
    {
      "icon": "⚙️",
      "title": [
        "AI 요청의 기본 설정",
        "Default AI settings"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "기본 AI와 번역",
            "Default AI and translation"
          ],
          "body": [
            "별도 지정 전에는 수집 AI를 사용합니다. 번역 언어는 실리태번 UI 언어를 따릅니다.",
            "Uses the collection AI unless overridden. Translation follows the SillyTavern UI language."
          ]
        },
        {
          "kind": "option",
          "label": [
            "최대 응답 토큰",
            "Max response tokens"
          ],
          "body": [
            "최대 응답 토큰 기본값은 20,000입니다.",
            "Default maximum response tokens: 20,000."
          ]
        },
        {
          "kind": "option",
          "label": [
            "타임아웃",
            "Timeout"
          ],
          "body": [
            "타임아웃 0은 별도 제한 없음입니다. 시간 초과 시 자동으로 다시 요청하지 않아요.",
            "Timeout 0 sets no additional limit. Timed-out requests are not automatically retried."
          ]
        }
      ]
    }
  ],
  "chat-settings": [
    {
      "icon": "💬",
      "title": [
        "채팅 및 기억 관리",
        "Chat and memory management"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "/hide 처리",
            "Hide"
          ],
          "body": [
            "수집된 원문을 다음 RP 요청에서 제외합니다. 채팅을 삭제하지 않습니다.",
            "excludes collected source from future RP requests, without deleting chat."
          ]
        },
        {
          "kind": "option",
          "label": [
            "남길 최근 수집 메시지 수",
            "Retain recent collected messages"
          ],
          "body": [
            "이미 저장한 메시지 중 최근 몇 개를 원문 맥락으로 유지할지 정합니다.",
            "keeps some recent collected source messages in context."
          ]
        },
        {
          "kind": "option",
          "label": [
            "메시지 삭제 시 자동 롤백",
            "Auto rollback on deletion"
          ],
          "body": [
            "마지막으로 수집한 채팅 끝부분을 삭제했을 때, 안전하게 복원할 수 있으면 마지막 수집을 되돌립니다.",
            "restores the latest collection when deletion from its collected chat end is verified and restoration is safe."
          ]
        }
      ]
    },
    {
      "icon": "🌐",
      "title": [
        "미리보기 Google 번역 사용",
        "Use Google Translate for previews"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "기본값은 꺼짐(AI)입니다. 켜고 수집 내용 확인에서 번역을 누르면 미리볼 원문이 Google로 전송됩니다. 저장할 때는 원문만 사용합니다.",
            "Off by default (AI). When enabled, translating a collection preview sends the source text to Google. Saving uses only the original."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "Google 미리보기는 로북매에 넘기지 않습니다. 자동 번역 연동을 켰다면 로북매가 저장 후 설정에 따라 따로 번역합니다. AI 미리보기는 원문과 대상 언어가 일치하면 재사용할 수 있습니다.",
            "Google previews never pass to Lorebook Manager. If linked, it translates separately after saving according to its settings. Matching AI previews can be reused for the same text and language."
          ]
        }
      ]
    },
    {
      "icon": "⚙️",
      "title": [
        "선택적 확장 연동",
        "Optional companion integration"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "예산관리기 권장 설정 자동 적용",
            "Apply recommended STLO settings automatically"
          ],
          "body": [
            "호환 STLO를 함께 설치하면 표시됩니다. 켜면 수집 저장 후 예산이 지정되지 않은 Memory와 Nexus 책에 한 번만 권장값을 적용합니다. 미설정 우선 점수는 Nexus 4, Memory 2로 지정합니다. 사용자가 지정하거나 이후 수정한 값은 유지합니다.",
            "Shown with compatible STLO. When enabled, applies recommended budgets once to each unconfigured Memory or Nexus book after a collection saves, setting unset priority scores to Nexus 4 and Memory 2. Manual settings and later edits are preserved."
          ]
        },
        {
          "kind": "option",
          "label": [
            "수집된 기억 자동 번역 연동 (로북매)",
            "Automatically translate collected memories"
          ],
          "body": [
            "호환 로어북 매니저를 함께 설치하면 표시됩니다. 켜면 신규·변경된 기억만 기존 번역 설정으로 번역합니다. 원문은 유지되며 추가 AI 사용량이 발생할 수 있습니다. 두 연동은 기본 꺼짐입니다.",
            "Shown with compatible Lorebook Manager. When enabled, translates only new or changed memories using existing translation settings. Originals are preserved; additional AI usage may apply. Both integrations default to off."
          ]
        }
      ]
    },
    {
      "icon": "⚙️",
      "title": [
        "기본값",
        "Defaults"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "/hide 처리",
            "Hide"
          ],
          "body": [
            "켜짐",
            "on"
          ]
        },
        {
          "kind": "option",
          "label": [
            "남길 최근 수집 메시지",
            "Retained recent messages"
          ],
          "body": [
            "0개",
            "0"
          ]
        },
        {
          "kind": "option",
          "label": [
            "자동 롤백",
            "Auto rollback"
          ],
          "body": [
            "꺼짐",
            "off"
          ]
        }
      ]
    }
  ],
  "mini-settings": [
    {
      "icon": "🔔",
      "title": [
        "내 입력창에 맞게",
        "Customize the mini menu"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "수집 알림",
            "Reminders"
          ],
          "body": [
            "수집 알림은 자동 수집을 꺼도 작동합니다.",
            "Reminders work even with automatic collection off."
          ]
        },
        {
          "kind": "option",
          "label": [
            "미니 메뉴",
            "Mini menu"
          ],
          "body": [
            "입력창 표시 여부, 20개 아이콘 중 모양, 왼쪽 / 오른쪽 위치와 크기를 지정할 수 있습니다. 기본 아이콘은 책, 크기는 14px입니다.",
            "Choose visibility, one of twenty icons, left/right placement and size. Default: book icon, 14px."
          ]
        },
        {
          "kind": "option",
          "label": [
            "작업 중",
            "While working"
          ],
          "body": [
            "작업 중에는 회전하는 모래시계, 완료 후에는 지정한 아이콘으로 돌아옵니다.",
            "During work the icon shows a spinning hourglass and returns to the chosen icon afterward."
          ]
        }
      ]
    }
  ],
  "stats": [
    {
      "icon": "📊",
      "title": [
        "무슨 수치를 보여주나요?",
        "What is measured?"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "AI 사용량",
            "AI usage"
          ],
          "body": [
            "입력, 출력, 캐시 토큰 및 비용.",
            "input, output, cached tokens and cost."
          ]
        },
        {
          "kind": "option",
          "label": [
            "수집 시간",
            "Duration"
          ],
          "body": [
            "소요 시간과 요청 횟수.",
            "Duration and AI request count."
          ]
        },
        {
          "kind": "option",
          "label": [
            "저장 결과",
            "Saved results"
          ],
          "body": [
            "새 Scene 수, 생성하거나 갱신한 Nexus 항목 수.",
            "new Scenes and created/updated Nexus entries."
          ]
        },
        {
          "kind": "option",
          "label": [
            "수집 상태",
            "Status"
          ],
          "body": [
            "저장 성공 / 실패.",
            "saved or failed."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "RP 모델이 아니라 기억 수집 및 관련 작업 AI의 사용량입니다.",
            "These are collection-related AI measurements, not roleplay model usage."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "실패 또는 경고가 나왔다면",
        "If a failure or warning appears"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "저장된 기억과 Hide 상태를 먼저 확인하세요. 이미 저장 성공한 결과를 무조건 다시 수집하면 안 됩니다.",
            "Check the saved memories and Hide status before retrying. Do not blindly re-collect a successfully saved range."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "통계에는 채팅 본문이나 인증 정보를 저장하지 않습니다.",
            "Statistics do not store chat text or credentials."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "중단된 수집 되돌리기는 정비소에서 마지막 수집 되돌리기를 다시 실행합니다.",
            "Retry an interrupted collection rollback using Workshop’s Undo latest collection."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "저장 실패 시 원상복구를 시도합니다.",
            "A failed save attempts rollback."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "로어북 저장 성공 이후 기록 또는 Hide 확인에 실패하면 성공 상태와 경고를 유지합니다. 책과 숨긴 원문을 확인한 뒤 다시 수집하세요.",
            "If logging or Hide verification fails after a successful lorebook save, success is retained with a warning. Inspect the books and hidden source before collecting again."
          ]
        }
      ]
    },
    {
      "icon": "💡",
      "title": [
        "통계를 해석할 때",
        "Reading statistics"
      ],
      "rows": [
        {
          "kind": "option",
          "label": [
            "보관 범위",
            "History"
          ],
          "body": [
            "최근 30회 수집 기록을 현재 브라우저에 보관합니다.",
            "Stores the latest 30 collections in the current browser."
          ]
        },
        {
          "kind": "option",
          "label": [
            "측정값",
            "Measurements"
          ],
          "body": [
            "공급자가 보고한 값과 추정값을 구분합니다. 미측정 값은 0이 아니며 캐시 토큰을 중복 합산하지 않아요.",
            "Distinguishes provider-reported and estimated values. Unmeasured is not zero; cache is not counted twice."
          ]
        },
        {
          "kind": "option",
          "label": [
            "로컬 통계 삭제",
            "Clear local stats"
          ],
          "body": [
            "로컬 통계를 삭제해도 기억, 설정, 복구 기록은 유지됩니다.",
            "Clearing local stats preserves memories, settings and recovery history."
          ]
        }
      ]
    }
  ],
  "debug": [
    {
      "icon": "🐞",
      "title": [
        "오류 제보",
        "Reporting an issue"
      ],
      "rows": [
        {
          "kind": "paragraph",
          "body": [
            "고급 설정 → 디버그에서 디버그 로그를 열어 복사하세요.",
            "Open Debug logs under Advanced settings → Debug and copy the log."
          ]
        },
        {
          "kind": "paragraph",
          "body": [
            "발생한 기능과 직전 작업을 함께 알려 주면 재현에 도움이 됩니다.",
            "Include the function and preceding action to help reproduce the issue."
          ]
        }
      ]
    }
  ]
};
