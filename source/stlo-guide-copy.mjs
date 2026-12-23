// Bilingual manual copy; separate from simulator state and controls.
export const stloGuideCopy={
  "budget": [
    ["전체 로어북 예산", "Total lorebook budget", [[null,null,"맨 위의 예산 비율과 상한은 실리태번 기본 월드 인포 설정에 즉시 반영됩니다. 상한 0은 토큰 상한만 없다는 뜻입니다. 최대 컨텍스트는 RP 프리셋을 따릅니다. Jev 주입 예산은 별개로 설정합니다.","The percentage and cap at the top immediately update native World Info settings. A cap of 0 removes only the token ceiling. Maximum context follows the RP preset. Jev injection budget is separate."]]],
    [
      "🎚️ 두 숫자만 먼저 기억하세요",
      "🎚️ Two numbers to start with",
      [
        [
          "우선 점수",
          "Priority score",
          "5가 가장 높고 1이 가장 낮아요. 기본값은 3이며 높은 점수부터 처리합니다.",
          "5 is highest and 1 lowest. Default: 3. Higher scores process first."
        ],
        [
          "최대 주입량",
          "Maximum injection",
          "한 권이 사용할 수 있는 토큰의 상한입니다. 반드시 그만큼 채우는 것은 아니에요.",
          "An upper limit on a book’s tokens, not a guaranteed allocation."
        ]
      ]
    ],
    [
      "💡 전체 예산이 8,000토큰이라면?",
      "💡 Example: 8,000 tokens",
      [
        [
          "Nexus",
          "Nexus",
          "우선 점수 5. 관계와 핵심 기억을 먼저 챙겨요.",
          "Priority 5, to process key relationship memories first."
        ],
        [
          "World",
          "World",
          "우선 점수 4. 세계관 설정은 그다음.",
          "Priority 4, to process world settings next."
        ],
        [
          "Memory",
          "Memory",
          "우선 점수 3, 최대 2,000토큰. 사건 기억의 양을 제한합니다.",
          "Priority 3, cap 2,000 tokens, limiting event memories."
        ],
        [
          "",
          "",
          "값을 바꾼 뒤 설정 저장을 눌러 주세요.",
          "Press Save Settings after making changes."
        ]
      ]
    ]
  ],
  "list": [
    [
      "📚 목록의 버튼은 무엇을 하나요?",
      "📚 List controls",
      [
        [
          "🔒 연결된 로어북",
          "🔒 Linked lorebook",
          "캐릭터나 그룹 멤버에 연결된 책은 자동으로 표시되며 여기서 제거할 수 없어요.",
          "Books linked to the character or group members appear automatically and cannot be removed here."
        ],
        [
          "× 추가한 로어북",
          "× Added lorebook",
          "현재 캐릭터 또는 그룹의 관리 설정만 초기화합니다. 원본 파일과 연결은 그대로 남아요.",
          "Resets only current character/group management settings. The original book and its links remain."
        ],
        [
          "모든 로어북 보기",
          "Show all lorebooks",
          "추가할 책의 선택 범위를 넓힙니다. 원하는 책을 선택하고 로어북 추가를 누르세요.",
          "Expands the picker. Choose a book and press Add lorebook."
        ],
        [
          "≡ 순서 이동",
          "≡ Move",
          "목록 표시 순서만 바꿉니다. 실제 처리 순서는 우선 점수와 세부 순서로 정해요.",
          "Changes display order only. Priority and fine order determine processing."
        ]
      ]
    ]
  ],
  "cap": [
    [
      "🧮 어떤 단위를 고르면 될까요?",
      "🧮 Choose a budget unit",
      [
        [
          "개별 제한 없음",
          "No individual limit",
          "다른 책과 전체 예산을 공유합니다.",
          "Shares the total budget."
        ],
        [
          "전체 로어북 예산에서 n%",
          "Lorebook budget %",
          "전체 예산이 8,000토큰일 때 25%는 최대 2,000토큰.",
          "25% of 8,000 gives a 2,000-token cap."
        ],
        [
          "최대 컨텍스트에서 n%",
          "Max context %",
          "최대 컨텍스트가 32,000일 때 25%는 최대 8,000토큰.",
          "25% of 32,000 gives an 8,000-token cap."
        ],
        [
          "토큰",
          "Tokens",
          "원하는 최대치를 직접 입력합니다.",
          "Enter a direct cap."
        ],
        [
          "예산 무시",
          "Ignore budget",
          "책 전체를 월드 인포 및 책별 예산에서 제외합니다. 위브처럼 일반 로어 예산을 차감하지 않아야 하는 책에 활용할 수 있어요.",
          "Exempts the entire book from World Info and book budgets. Useful for books such as Weave."
        ],
        [
          "",
          "",
          "예산 무시는 상시 주입 정책보다 우선합니다. 원래 발동 조건과 Jev의 별도 예산은 유지돼요.",
          "Ignore budget overrides always-on policy; native activation and Jev’s separate budget remain."
        ]
      ]
    ]
  ],
  "order": [
    [
      "🔢 세부 순서 조정",
      "🔢 Fine order",
      [
        [
          "양수",
          "Positive",
          "먼저 처리합니다. 예: +250.",
          "Processes earlier. Example: +250."
        ],
        [
          "음수",
          "Negative",
          "나중에 처리합니다. 예: -500.",
          "Processes later. Example: -500."
        ],
        [
          "그룹 채팅에만 적용",
          "Group chats only",
          "1:1 채팅에서는 세부 순서값을 적용하지 않아요.",
          "Ignores fine order in one-to-one chats."
        ],
        [
          "",
          "",
          "입력 범위는 -10,000~+10,000. 큰 값은 우선 점수 구간을 넘어갈 수 있어요.",
          "Range: −10,000 to +10,000. Large values may cross priority bands."
        ]
      ]
    ],
    [
      "🎲 무작위 제외",
      "🎲 Random trim",
      [
        [
          "",
          "",
          "이미 발동한 일반 항목의 예산 처리 순서를 섞습니다.",
          "Shuffles budget processing of already activated native entries."
        ],
        [
          "",
          "",
          "보호 정책이 적용된 파란불, Jev 적용 책의 파란불과 Jev 선택 순서는 유지합니다.",
          "Preserves protected always-on entries, always-on entries in Jev books, and Jev’s selection order."
        ],
        [
          "",
          "",
          "별도 보호도 Jev도 없는 책의 파란불은 무작위 대상이 될 수 있어요.",
          "Unprotected always-on entries in non-Jev books may be shuffled."
        ]
      ]
    ]
  ],
  "protection": [
    [
      "🔵 파란불 6,000토큰 / 책 예산 5,000토큰",
      "🔵 6,000 always-on tokens / 5,000-token cap",
      [
        [
          "기본",
          "Default",
          "별도 보호 없이 기존 발동 조건과 예산을 적용합니다.",
          "Normal activation and budget processing."
        ],
        [
          "우선 보호",
          "Protect first",
          "파란불부터 챙기되 5,000토큰 안에서 가능한 만큼 넣어요.",
          "Prioritizes blue entries within 5,000 tokens."
        ],
        [
          "주입 보장",
          "Guarantee injection",
          "파란불 6,000토큰을 유지합니다. 이 토큰은 예산에서 차감돼요.",
          "Retains and charges 6,000 blue tokens."
        ],
        [
          "예산 제외",
          "Exclude from budget",
          "파란불 6,000토큰은 차감하지 않습니다. 일반 로어에 최대 5,000토큰을 더 쓸 수 있어요.",
          "Retains 6,000 blue tokens without charging them, leaving up to 5,000 for other lore."
        ]
      ]
    ],
    [
      "⚠️ 적용 조건",
      "⚠️ Limits still apply",
      [
        [
          "",
          "",
          "전체 월드 인포 예산, 모델 한도, Jev의 별도 예산과 원래 발동 조건에 따라 결과는 달라질 수 있습니다.",
          "Results depend on the global World Info budget, model limits, separate Jev budget and native activation."
        ]
      ]
    ]
  ],
  "book-jev": [
    [
      "📖 이 책만 다르게 쓰고 싶다면",
      "📖 Override only this book",
      [
        [
          "Jev에서 제외",
          "Exclude from Jev",
          "Memory를 Jev 판정에서 빼고 기존 키워드·벡터 발동은 유지합니다.",
          "Excludes Memory from Jev while preserving native keyword/vector activation."
        ],
        [
          "공통 설정 따르기",
          "Inherit shared settings",
          "Jev 호출 탭에 설정한 읽기 방식을 사용해요.",
          "Uses the reading method set in the Jev recall tab."
        ],
        [
          "책별 읽기 방식",
          "Per-book reading",
          "전문, 요약, 요약 선별 후 전문 검토를 이 책에만 지정할 수 있습니다. 기존 Summary/Result가 없으면 전문을 읽고, 두 단계 검토는 요청이 늘 수 있어요.",
          "Choose full text, summary, or summary then full review for this book. Without Summary/Result, it reads full text. Two-stage review may add requests."
        ],
        [
          "그룹 채팅의 Jev",
          "Jev in groups",
          "그룹에서는 책별로 Jev 사용 여부를 설정합니다.",
          "Groups enable Jev per book."
        ]
      ]
    ]
  ],
  "vector": [
    [
      "🎯 값을 높이면 더 엄격해져요",
      "🎯 Higher values are more selective",
      [
        [
          "빈 칸",
          "Blank",
          "실리태번 전체 임계값을 따릅니다. 이 예시에서는 0.50이에요.",
          "Inherits the global threshold, 0.50 in this example."
        ],
        [
          "낮은 값",
          "Lower value",
          "더 폭넓게 검색합니다.",
          "Returns broader matches."
        ],
        [
          "높은 값",
          "Higher value",
          "더 비슷한 기억만 검색합니다. 0.80으로 바꾸면 예시의 0.89인 기억만 통과해요.",
          "Returns closer matches. At 0.80, only the 0.89 example passes."
        ],
        [
          "",
          "",
          "범위는 0~1이며 벡터 저장소가 필요합니다. 실제 점수는 문맥과 벡터 모델에 따라 달라요.",
          "Range: 0–1; requires vector storage. Actual scores depend on context and embeddings."
        ],
        [
          "",
          "",
          "서로 다른 임계값은 검색을 나누지만 전체 검색 개수 한도를 공유합니다.",
          "Different thresholds split searches but share the overall result limit."
        ]
      ]
    ]
  ],
  "group": [
    [
      "👥 발언 캐릭터에 따라 다르게 적용하기",
      "👥 Apply settings by speaker",
      [
        [
          "1. 캐릭터 추가",
          "1. Add character",
          "시리우스를 추가합니다.",
          "Add Sirius."
        ],
        [
          "2. 우선 점수 설정",
          "2. Set priority",
          "시리우스의 점수를 5로 설정합니다.",
          "Set Sirius’s priority to 5."
        ],
        [
          "3. 발언 캐릭터 비교",
          "3. Compare speakers",
          "이번 발언 캐릭터를 바꿔 적용되는 값을 확인하세요.",
          "Change the example speaker to inspect the applied value."
        ]
      ]
    ],
    [
      "🔒 지정한 캐릭터가 말할 때만 사용",
      "🔒 Only use for assigned speakers",
      [
        [
          "켜짐",
          "On",
          "지정되지 않은 피터의 발언에는 Memory가 제외됩니다.",
          "Excludes Memory when unassigned Peter speaks."
        ],
        [
          "꺼짐",
          "Off",
          "미지정 캐릭터는 책의 기본값을 따릅니다.",
          "Unassigned speakers use the book defaults."
        ],
        [
          "",
          "",
          "그룹 전용 설정이에요. 1:1 채팅에는 일반 책 설정을 적용합니다.",
          "Group-only setting. One-to-one chats use normal book settings."
        ]
      ]
    ]
  ],
  "connection": [
    [
      "🔌 연결 방식",
      "🔌 Connection method",
      [
        [
          "연결 프로필",
          "Connection profile",
          "나노GPT 또는 호환 TypeSafe Custom 프로필을 선택합니다.",
          "Select a NanoGPT or compatible TypeSafe Custom profile."
        ],
        [
          "직접 연결",
          "TypeSafe direct",
          "키 저장 → 필요 시 연결 테스트 → 설정 저장 순서예요. 실제 키는 실리태번 키 저장소에 보관됩니다.",
          "Save the key, optionally test, then Save Settings. Real keys live in SillyTavern’s secret store."
        ]
      ]
    ],
    [
      "👤 어디까지 적용될까요?",
      "👤 Scope",
      [
        [
          "1:1 채팅",
          "One-to-one chat",
          "Jev 사용 스위치는 모든 1:1 채팅에 공통입니다. 캐릭터를 변경해도 유지되며 현재 채팅에 활성화된 책만 검토합니다. 채팅방에만 연결된 책도 포함하며, 활성 로어북이 없으면 Jev를 호출하지 않습니다. 이전에 한 캐릭터라도 켜 두었다면 공통 ON으로 적용되고 새 설치는 기본 꺼짐입니다.",
          "One shared switch for all one-to-one chats. It persists across characters and reviews only books active in the current chat, including chat-only links. Without active books, no Jev API request is made. Any previously enabled character switch becomes shared ON; new installations default to OFF."
        ],
        [
          "그룹 채팅",
          "Group chat",
          "예산 관리의 책별 Jev 설정을 사용합니다.",
          "Uses per-book Jev settings in Budget."
        ],
        [
          "공통 설정",
          "Shared settings",
          "연결, 전체 주입 예산과 고급 설정은 공통입니다.",
          "Connection, total injection budget and advanced settings are shared."
        ]
      ]
    ]
  ],
  "injection": [
    [
      "🧠 Jev가 읽는 양과 RP에 넣는 양은 달라요",
      "🧠 Reading and injection are different",
      [
        [
          "",
          "",
          "Jev 전체 주입 예산은 골라낸 로어를 RP에 넣을 최대 토큰 수입니다. 상시 주입도 포함하고 전문 기준으로 계산해요.",
          "The Jev injection budget caps selected full-text lore, including always-on entries."
        ],
        [
          "",
          "",
          "AI가 읽는 양이나 요청 입력 상한을 정하는 값이 아닙니다. 전체 월드 인포 예산과 책별 예산도 함께 적용해요.",
          "It is not AI input size or a request limit. Global and book budgets also apply."
        ]
      ]
    ],
    [
      "🔍 검토 범위",
      "🔍 Review scope",
      [
        [
          "전체 로어북 항목",
          "All entries",
          "모든 적격 로어를 판정합니다. 기본값이에요.",
          "Reviews every eligible entry. Default."
        ],
        [
          "벡터 및 키워드 검색 후보",
          "Search candidates",
          "기존 검색에 걸린 후보만 판정합니다.",
          "Reviews existing vector and keyword hits."
        ],
        [
          "입력량에 따라 자동 전환",
          "Adaptive switching",
          "예상 입력량에 따라 전체 판정과 검색 후보 보강을 전환합니다.",
          "Switches between full review and supplemented hits."
        ]
      ]
    ],
    [
      "📄 읽기 방식",
      "📄 Reading method",
      [
        [
          "전문 읽기",
          "Full text",
          "로어 본문 전체를 읽습니다.",
          "Reads the whole entry."
        ],
        [
          "요약 읽기",
          "Summary",
          "기존 Summary/Result를 사용합니다. 없으면 전문을 읽어요.",
          "Uses existing Summary/Result, or full text when absent."
        ],
        [
          "요약 선별 후 전문 검토",
          "Summary then full review",
          "요약으로 후보를 고른 뒤 전문을 검토합니다. 요청이 늘 수 있어요.",
          "Selects candidates by summary, then reviews full text. May add requests."
        ]
      ]
    ]
  ],
  "adaptive": [
    [
      "🔄 기본 전환 기준은 56,000토큰",
      "🔄 Default threshold: 56,000 tokens",
      [
        [
          "56,000 이하",
          "At or below 56,000",
          "전체 적격 항목을 판정합니다.",
          "Reviews all eligible entries."
        ],
        [
          "56,000 초과",
          "Above 56,000",
          "검색 후보에 기억 단서를 보강합니다.",
          "Reviews search hits plus memory cues."
        ],
        [
          "검색 불가 / 적격 후보 없음",
          "No usable hits",
          "전체 판정으로 돌아갑니다.",
          "Falls back to full review."
        ],
        [
          "",
          "",
          "단서가 없는 긴 기억은 놓칠 수 있어요. 기준값은 예상 입력량이지 주입 예산이 아닙니다.",
          "Long memories without cues may be missed. The threshold is estimated input, not injection budget."
        ]
      ]
    ],
    [
      "📨 요청 방식",
      "📨 Request mode",
      [
        [
          "자동 분할",
          "Automatic splitting",
          "56K 추정 토큰 기준으로 나눕니다. 나노GPT는 이 방식만 사용합니다.",
          "Splits around 56K estimated tokens. NanoGPT only supports this mode."
        ],
        [
          "단일 요청 우선",
          "Prefer one request",
          "TypeSafe 직접 연결에서 사용할 수 있어요. 필요할 때 최대 230K 추정 토큰까지 사용합니다.",
          "Available in TypeSafe direct mode, up to 230K estimated tokens if needed."
        ]
      ]
    ]
  ],
  "advanced": [
    [
      "⚙️ 처음에는 기본값으로 충분해요",
      "⚙️ Start with the defaults",
      [
        [
          "최근 메시지 수",
          "Recent messages",
          "기본 20개.",
          "Default: 20."
        ],
        [
          "메시지 글자 제한",
          "Message character limit",
          "0이면 전문. 양수로 설정하면 끝부분을 남깁니다.",
          "Zero reads full text; a positive limit keeps the end."
        ],
        [
          "로어 글자 제한",
          "Lore character limit",
          "0이면 전문. 양수로 설정하면 본문의 앞뒤를 남깁니다.",
          "Zero reads full text; a positive limit keeps the beginning and end."
        ],
        [
          "기본값 복원",
          "Restore defaults",
          "필요할 때 기본 설정으로 돌릴 수 있어요.",
          "Restore defaults when needed."
        ],
        [
          "",
          "",
          "판정 성향은 균형, 보너스는 꺼짐이 기본값입니다. 필요한 항목만 조절하고 설정 저장을 눌러 주세요.",
          "Balanced and Bonus off are the defaults. Change only what you need, then save."
        ]
      ]
    ]
  ],
  "tendency": [
    [
      "🍻 호그스미드에서 식당을 찾는 장면이라면?",
      "🍻 Finding a restaurant in Hogsmeade",
      [
        [
          "◎ 엄격",
          "◎ Strict",
          "식당 출입 규칙처럼 지금 꼭 필요한 정보.",
          "Essential information, such as entry rules."
        ],
        [
          "◈ 신중",
          "◈ Cautious",
          "꼭 필요한 정보와 바로 다음 답변에 직접 도움이 되는 정보.",
          "Essential information and lore that directly improves the next reply."
        ],
        [
          "⚖️ 균형",
          "⚖️ Balanced",
          "메뉴와 영업 관습처럼 현재 장면에 구체적으로 도움이 되는 정보.",
          "Useful information now, such as menus and customs."
        ],
        [
          "✦ 관대",
          "✦ Generous",
          "식사 후 들를 인근 상점처럼 자연스럽게 이어질 장면의 정보까지.",
          "Information useful in a natural continuation, such as nearby shops."
        ],
        [
          "🎁 보너스",
          "🎁 Bonus",
          "피터의 거미줄 농담처럼 직접 관련은 없어도 불쑥 떠오르면 재미있을 로어를 고려합니다.",
          "Considers distinctive lore, such as Peter’s web-fluid joke, even without direct relevance."
        ],
        [
          "",
          "",
          "보너스는 무작위 추첨이나 고정 슬롯이 아니에요. 기존 예산을 따르며 선택 개수는 고정되어 있지 않습니다.",
          "Bonus is not a lottery or fixed slot. It follows existing budgets and has no fixed selection count."
        ]
      ]
    ]
  ],
  "partial": [
    [
      "✂️ 긴 기억의 필요한 원문만 가져오기",
      "✂️ Inject only relevant original passages",
      [
        [
          "적용 조건",
          "Eligibility",
          "내장 프롬프트, 읽기 제한 없음, Timeline/Scene/Result 구조가 분명한 긴 적격 기억.",
          "Built-in prompt, no reading limits, eligible long memories with clear Timeline/Scene/Result structure."
        ],
        [
          "확실하지 않다면",
          "If uncertain",
          "전문을 유지합니다.",
          "Keeps the full text."
        ],
        [
          "예산 차감",
          "Budget charge",
          "전문 기준 예산은 그대로 사용합니다. 발췌로 남은 공간에 추가 로어를 배정하지 않아요.",
          "Charges the full-text budget; saved space is not reallocated."
        ],
        [
          "",
          "",
          "새 AI 요청을 보내거나 원문 로어북을 수정하지 않습니다.",
          "Does not add AI requests or edit the source lorebook."
        ]
      ]
    ]
  ],
  "prompts": [
    [
      "✍️ 내 판정 기준 만들기",
      "✍️ Create custom selection criteria",
      [
        [
          "1. 다른 이름으로 저장",
          "1. Save as",
          "프롬프트 이름과 본문을 입력합니다.",
          "Enter a name and prompt body."
        ],
        [
          "2. 프롬프트 편집",
          "2. Edit",
          "저장한 프롬프트를 선택해 수정하거나 이름을 변경하고 삭제할 수 있어요.",
          "Select a saved prompt to edit, rename or delete."
        ],
        [
          "3. 가져오기 / 내보내기",
          "3. Import / export",
          "프롬프트를 JSON으로 옮길 수 있습니다.",
          "Transfer prompts as JSON."
        ],
        [
          "",
          "",
          "판정 성향을 변경하면 내장 프롬프트로 돌아갑니다.",
          "Changing tendency restores the built-in prompt."
        ]
      ]
    ]
  ],
  "report-budget": [
    [
      "📊 Jev를 쓰지 않아도 볼 수 있어요",
      "📊 Available without Jev",
      [
        [
          "책별 사용량",
          "Per-book usage",
          "책마다 허용한 최대 주입량과 사용량을 비교합니다.",
          "Compares each book’s cap and usage."
        ],
        [
          "예산 초과 제외",
          "Excluded by budget",
          "발동했지만 예산 때문에 제외된 항목이 있는지 확인하세요.",
          "Check activated entries omitted by budget."
        ],
        [
          "최근 실행 비교",
          "Recent runs",
          "이전 호출 결과와 비교할 수 있어요.",
          "Compare earlier recall results."
        ],
        [
          "",
          "",
          "보고서를 여는 것만으로 AI 요청이 발생하지 않습니다.",
          "Opening the report does not trigger AI requests."
        ]
      ]
    ]
  ],
  "report-jev": [
    [
      "🔎 검색 결과를 읽는 순서",
      "🔎 Reading the results",
      [
        [
          "판정 대상 / 미판정",
          "Candidates / unevaluated",
          "Jev가 어떤 범위를 처리했는지 확인합니다. 미판정 항목은 탈락으로 간주하지 않으며 기존 발동 조건과 예산을 따릅니다.",
          "Check the scope of review. Unevaluated entries are not treated as rejected; they follow their existing activation conditions and budgets."
        ],
        [
          "Jev 선택 / 예산 내 선택",
          "Selected / within budget",
          "판정한 기억 중 어떤 항목이 예산에 들어왔는지 확인합니다.",
          "See which decisions fit the budget."
        ],
        [
          "실제 발동 / 주입 확인",
          "Activated / verified inclusion",
          "발동과 실제 RP 주입 근거를 구분하세요. 미확인은 미주입이 아닙니다.",
          "Distinguish activation from evidence of injection. Unverified is not omitted."
        ],
        [
          "AI 사용량",
          "AI usage",
          "요청량과 소요 시간을 펼쳐 확인합니다.",
          "Expand usage to inspect request sizes and time."
        ]
      ]
    ],
    [
      "🧾 세 숫자는 서로 달라요",
      "🧾 Three distinct quantities",
      [
        [
          "Jev AI 입력",
          "Jev AI input",
          "판정에 사용한 입력량.",
          "Input used for review."
        ],
        [
          "Jev 주입 예산",
          "Jev injection budget",
          "선택한 기억의 전문 기준 사용량.",
          "Full-text budget usage."
        ],
        [
          "실제 RP 주입",
          "Actual RP injection",
          "RP에 실제 포함된 토큰 수.",
          "Tokens actually included in RP."
        ],
        [
          "",
          "",
          "미계측 값은 0이 아닙니다. 캐시 토큰은 중복 합산하지 않아요. 보고서는 AI를 호출하지 않습니다.",
          "Unmeasured is not zero. Do not double-count cache. Reports do not call AI."
        ]
      ]
    ],
    [
      "🔗 월드인포인포와 함께 쓸 때",
      "🔗 Using World Info Info",
      [
        [
          "",
          "",
          "월드인포인포 책 버튼을 챗탑바에 표시하면 STLO의 중복 바로가기만 사라집니다. 연동 시 중복 발동 목록과 실제 주입 상세는 기본 접힘입니다.",
          "The World Info Info top-bar book button hides only the duplicate STLO shortcut. Duplicate activation and inclusion details start collapsed."
        ]
      ]
    ]
  ]
};
