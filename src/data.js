// =========================================================
// Project data — IDs and seeds only. No real content.
// Adding a project = adding one entry here.
// =========================================================
window.PROJECTS = [
  {
    id: "p1",
    seed: 7,
    name: "유니모",
    genre: "모바일 캐주얼 수집·육성",
    year: "2025",
    desc: "몬스터를 피해 재화를 모아 나만의 별나무를 키우자!",
    tags: ["State Machine", "Factory Method", "Event Queue", "Object Pooling"],
    overview: {
      subtitle: "몬스터를 피해 재화를 모아 나만의 별나무를 키우자!",
      keyVisual: "./asset/unimo/title.png",
      links: {
        repository: "https://github.com/harangji/Unimo-StarTree",
        gameplay: "",
      },
      meta: {
        genre: "모바일 캐주얼 수집·육성",
        duration: "2025.07.02 ~ 2025.08.08 (37일)",
        team: "9인 팀 (개발 4, 기획 5)",
        environment: ["Unity 2022.3.16f1 LTS", "JetBrains Rider", "Sourcetree"],
      },
      intent: [
        { label: "목표",     value: "기업 협약 기반 산학 협업으로, 파트너사 게임의 콘텐츠를 더 재미있게 개선하는 것이 팀의 공통 목표였습니다." },
        { label: "팀 구조",  value: "기획 파트가 방향을 수립하면 개발 파트가 구현하는 **기획-개발 분업 구조** 안에서 담당 시스템을 맡았습니다." },
        { label: "담당 역할", value: "보스 몬스터 추가, 공격 패턴 설계, 몬스터 종류 확장, **스폰 로직 재설계**, 행동 로직 최적화를 담당했습니다." },
        { label: "설계 원칙", value: "새 기능 추가 시 **기존 코드를 건드리지 않는 것**을 원칙으로, **데이터나 클래스 추가**로만 확장되도록 구조를 결정했습니다." },
      ],
      techChips: [
        "Unity 2022 LTS",
        "URP",
        "State Machine",
        "Factory Method",
        "Event Queue",
        "Object Pooling",
      ],
    },
    features: [
      {
        num: 1,
        title: "예측하고 반응하는 보스전",
        desc: "보스는 4가지 공격 패턴을 쿨타임에 따라 전환합니다. 패턴을 예측하고 피할수록 전투의 긴장감과 공략의 재미가 커집니다.",
        image: "./asset/unimo/feature-1.png",
      },
      {
        num: 2,
        title: "초반의 여유, 후반의 압박",
        desc: "몬스터는 웨이브마다 단계적으로 등장합니다. 초반엔 재화를 모을 여유가 있지만, 후반엔 압박감이 커집니다.",
        image: "./asset/unimo/feature-2.png",
      },
      {
        num: 3,
        title: "자연스럽게 이어지는 몬스터 행동",
        desc: "몬스터는 등장부터 퇴장까지 자연스럽게 이어갑니다. 끊기지 않는 상태 전환이 플레이에 생동감을 더합니다.",
        image: "./asset/unimo/feature-3.png",
      },
    ],
    featuresVideo: "",
    challenges: [
      {
        // SECTION C — Technical Challenge 01 (구조 설계 / Abstract Factory)
        title: "몬스터 스폰 확장 구조 개선",
        subtitle: "기존 Generator 수정 없이 Factory와 TSV 기반으로 신규 몬스터와 스테이지별 스폰 설정의 확장 비용을 줄인 구조로 개선",
        media: {
          before: {
            src: "./asset/unimo/TS1_Before.png",
            alt: "Generator 클래스마다 확률을 하드코딩한 문제 구조",
            label: "해결 전",
            note: "Generator 클래스마다 확률 하드코딩",
            caption: "새 몬스터를 추가할 때마다 Generator 클래스를 직접 수정해야 하는 구조",
          },
          after: {
            src: "./asset/unimo/TS1_After.png",
            alt: "TSV 데이터와 팩토리 배열로 교체된 개선 후 구조",
            label: "해결 후",
            note: "TSV 데이터 + 팩토리 배열로 교체",
            caption: "MonsterSpawner가 TSV 데이터를 읽고 팩토리 배열에서 알맞은 팩토리를 선택하는 구조",
          },
        },
        problem:
          "몬스터 생성 방식이 **몬스터별 전용 Generator**에 강하게 묶여 있었습니다. 스폰 확률과 패턴도 코드에 직접 적혀 있어, 새 몬스터 추가 때마다 **Generator를 수정**해야 했습니다.",
        cause:
          "스폰 확률·패턴·몬스터 선택 흐름이 **Generator 내부**에 함께 들어 있어 데이터 변경과 생성 로직 변경이 분리되지 않았습니다.",
        alternatives: [
          {
            label: "대안 1",
            title: "ISpawner 인터페이스만 추가",
            body: "기존 Generator들을 공통 인터페이스로 묶어 호출 방식만 통일. 확률·패턴 데이터는 여전히 각 클래스 내부에 존재.",
          },
          {
            label: "대안 2",
            title: "Factory Method + TSV 데이터 분리",
            body: "스포너가 TSV에서 스테이지별 등장 확률·패턴을 읽고, 몬스터별 생성 로직은 Factory 클래스로 분리합니다.",
            chosen: true,
          },
        ],
        why: [
          "**확률 분리**: TSV로 스테이지별 등장 확률 조정 가능.",
          "**확장 명확화**: 신규 몬스터는 Factory, Spawner 매핑, TSV/Inspector 연결로 추가.",
        ],
        tradeoff: [
          "**매핑 관리**: Factory와 Spawner 배열/분기를 함께 관리해야 함.",
          "**수동 연결**: Unity Inspector에서 Factory와 프리팹을 직접 연결해야 함.",
        ],
        results: [
          { metric: "코드 → TSV",                         label: "스테이지 확률 관리" },
          { metric: "Generator 수정 → Factory/매핑 추가", label: "신규 몬스터 추가 범위" },
          { metric: "Generator 집중 → Spawner/Factory 분리", label: "생성 책임 분리" },
        ],
        code: {
          caption: "팩토리 메서드 구조와 TSV 기반 스폰 선택 로직",
          files: [
            {
              name: "MonsterFactory.cs",
              lang: "C#",
              highlightLines: [9, 12],
              body:
`// 몬스터별 생성 로직을 Factory 클래스로 분리합니다.
public abstract class MonsterFactory : MonoBehaviour
{
    [SerializeField] protected GameObject monsterPattern1;
    [SerializeField] protected GameObject monsterPattern2;
    [SerializeField] protected GameObject monsterPattern3;

    // Spawner는 구체 몬스터를 모르고 Factory에 생성만 요청합니다.
    public abstract MonsterController SpawnMonster(int allowedPattern);

    // 패턴별 비용 계산은 몬스터마다 다르므로 각 Factory가 구현합니다.
    protected abstract int GetCostFromRate(int rate, int allowedPattern);
}`,
            },
            {
              name: "MonsterSpawner.cs",
              lang: "C#",
              highlightLines: [4, 5, 47, 48, 49, 50, 51],
              body:
`// TSV 데이터를 읽어 스테이지별 확률로 몬스터 팩토리를 선택합니다.
public class MonsterSpawner : MonoBehaviour
{
    [SerializeField] private TsvSpawnData spawnData;             // TSV에서 읽은 스폰 데이터
    [SerializeField] private MonsterFactory[] monsterFactories;  // Inspector에서 Factory 매핑

    private SpawnData currentSpawnData;
    private WaitForSeconds spawnDelay = new WaitForSeconds(1f);

    private void Awake()
    {
        FindSpawnData();
        StartCoroutine(StartSpawner());
    }

    // 스테이지 번호를 TSV Key로 변환해 해당 스폰 데이터를 조회합니다.
    private void FindSpawnData()
    {
        int stage = StageLoader.CurrentStageNumber;
        string key;

        if (stage >= 101)
            key = (stage % 10 == 0) ? "100" : "91~99";
        else if (stage == 0)
            key = "1~9";
        else if (stage % 10 == 0)
            key = stage.ToString();
        else
        {
            int min = (stage / 10) * 10 + 1;
            int max = ((stage / 10) + 1) * 10 - 1;
            key = \`\${min}~\${max}\`;
        }

        currentSpawnData = spawnData.GetData(key);
    }

    // 1초마다 누적 확률로 몬스터 종류를 선택해 스폰합니다.
    private IEnumerator StartSpawner()
    {
        yield return new WaitForSeconds(3f);

        while (true)
        {
            var rate = Random.Range(0, 100);

            if      (rate < currentSpawnData.MonsterSpawnRates[0]) monsterFactories[0].SpawnMonster(currentSpawnData.Pattern);
            else if (rate < currentSpawnData.MonsterSpawnRates[1]) monsterFactories[1].SpawnMonster(currentSpawnData.Pattern);
            else if (rate < currentSpawnData.MonsterSpawnRates[2]) monsterFactories[2].SpawnMonster(currentSpawnData.Pattern);
            else if (rate < currentSpawnData.MonsterSpawnRates[3]) monsterFactories[3].SpawnMonster(currentSpawnData.Pattern);
            else if (rate < currentSpawnData.MonsterSpawnRates[4]) monsterFactories[4].SpawnMonster(currentSpawnData.Pattern);

            yield return spawnDelay;
        }
    }
}`,
            },
          ],
        },
      },
      {
        // SECTION D — Technical Challenge 02
        title: "전투 효과 확장 시 발신자 코드 반복 수정",
        subtitle: "CombatEvent 플래그 구조로 신규 효과를 수신자 단일 분기에서 처리하도록 예방 설계",
        media: {
          before: {
            src: "./asset/unimo/TS2_Before.png",
            alt: "전투 효과를 개별 파라미터로 넘겨 발신자 코드가 반복 수정되는 문제 상황",
            label: "해결 전",
            note: "효과 추가마다 파라미터 증가",
            caption: "신규 효과 추가마다 발신자 코드와 수신자 시그니처를 동시에 수정해야 하던 상태",
          },
          after: {
            src: "./asset/unimo/TS2_After.png",
            alt: "CombatEvent DTO 플래그 구조로 발신자 코드 변경 없이 효과를 확장하는 개선 후",
            label: "해결 후",
            note: "CombatEvent 프로퍼티만 추가",
            caption: "신규 효과를 CombatEvent에 프로퍼티 1개 추가만으로 발신자 코드 변경 없이 확장하는 상태",
          },
        },
        problem:
          "전투 효과를 개별 파라미터로 전달하면, 신규 효과 추가마다 **발신 코드 시그니처와 수신자를 동시에 수정**해야 하는 문제가 반복될 것이 예상됐습니다.",
        cause:
          "전투 효과를 함수 인자로 직접 넘기면, 새 효과가 생길 때마다 **입력값이 계속 늘어나는 구조**였습니다. 반복 수정을 막기 위해 초기 단계부터 **확장 가능한 예방 설계**가 필요했습니다.",
        alternatives: [
          {
            label: "대안 1",
            title: "효과별 전용 메서드",
            body: "기셜·넉백·시간 감소마다 전용 메서드 추가. 호출 측에서 필요한 것을 직접 골라 실행.",
          },
          {
            label: "대안 2",
            title: "전투 효과 데이터 객체 + 플래그",
            body: "효과 정보를 데이터 객체에 담고 플래그로 구분. 수신 함수는 하나로 유지하고 내부에서 플래그를 읽어 처리.",
            chosen: true,
          },
        ],
        why: [
          "**발신자 불변**: 신규 효과 추가 시 데이터 객체에 값만 추가하면 호출 코드 유지.",
          "**단일 진입점**: 하나의 데미지 처리 함수에서 모든 효과를 처리해 흐름 추적이 쉬움.",
        ],
        tradeoff: [
          "**암묵적 결합**: 데이터 객체가 커질수록 어떤 값이 어디서 설정되는지 확인 필요.",
          "**기본값 실수 위험**: 기본값 설정 오류 시 의도하지 않은 효과 발생 가능.",
        ],
        results: [
          { metric: "0줄",                            label: "발신자 코드 수정" },
          { metric: "1개",                            label: "수신 진입점 (TakeDamage)" },
          { metric: "+1 프로퍼티\n+1 수신자 분기", label: "신규 효과 추가 비용" },
        ],
        code: {
          caption: "CombatEvent DTO 플래그 구조와 단일 큐 디스패처",
          files: [
            {
              name: "CombatEvent.cs",
              lang: "C#",
              highlightLines: [17, 18, 19, 20],
              body:
`// 인게임 이벤트의 공통 베이스입니다. Combat과 Heal을 하나의 큐로 관리합니다.
public abstract class InGameEvent
{
    public enum EventType { Unknown, Combat, Heal }

    public IDamageAble Sender   { get; set; }
    public IDamageAble Receiver { get; set; }
    public abstract EventType Type { get; }
}

// 전투 이벤트 DTO — 플래그를 추가해 효과를 확장합니다.
public class CombatEvent : InGameEvent
{
    public int      Damage            { get; set; }
    public Vector3  HitPosition       { get; set; }
    public Collider Collider          { get; set; }
    public bool     CanStunned        { get; set; } = true;   // 스턴 허용 여부
    public bool     IsStrongKnockback { get; set; }           // 강한 넉백 여부
    public bool     IsTimeReduceMod   { get; set; } = false;  // 시간 감소 효과 여부
    public float    TimeReduceAmount  { get; set; } = 0f;     // 감소할 시간(초)
    public override EventType Type => EventType.Combat;
}

public class HealEvent : InGameEvent
{
    public float Heal { get; set; }
    public override EventType Type => EventType.Heal;
}`,
            },
            {
              name: "CombatSystem.cs",
              lang: "C#",
              highlightLines: [29, 33, 38, 48],
              body:
`// 인게임 이벤트 큐를 관리하고 매 프레임 수신자에게 전달합니다.
public class CombatSystem : MonoBehaviour
{
    private const int MAX_EVENT_PROCESS_COUNT = 10;

    public class Callbacks
    {
        public Action<CombatEvent> OnCombatEvent;
        public Action<HealEvent>   OnHealEvent;
    }

    public static CombatSystem Instance;
    public readonly Callbacks Events = new Callbacks();

    private Queue<InGameEvent> inGameEventQueue = new Queue<InGameEvent>();

    private void Awake() => Instance = this;

    // 매 프레임 최대 10개의 이벤트를 처리합니다.
    private void Update()
    {
        int processCount = 0;

        while (inGameEventQueue.Count > 0 && processCount < MAX_EVENT_PROCESS_COUNT)
        {
            var inGameEvent = inGameEventQueue.Dequeue();

            // 이벤트 타입에 따라 단일 진입점으로 전달합니다.
            switch (inGameEvent.Type)
            {
                case InGameEvent.EventType.Combat:
                    var combatEvent = inGameEvent as CombatEvent;
                    inGameEvent.Receiver.TakeDamage(combatEvent);
                    Events.OnCombatEvent?.Invoke(combatEvent);
                    break;
                case InGameEvent.EventType.Heal:
                    var healEvent = inGameEvent as HealEvent;
                    inGameEvent.Receiver.TakeHeal(healEvent);
                    Events.OnHealEvent?.Invoke(healEvent);
                    break;
            }

            processCount++;
        }
    }

    // 발신자는 여기에 넣기만 하면 됩니다. 수신자 코드는 수정 없이 처리됩니다.
    public void AddInGameEvent(InGameEvent inGameEvent)
    {
        inGameEventQueue.Enqueue(inGameEvent);
    }
}`,
            },
          ],
        },
      },
    ],
    retrospective: {
      keep: [
        {
          title: "확장 비용을 먼저 계산하고 구조를 바꾼 설계.",
          body: [
            "스폰 확률과 스테이지 설정을 TSV로 분리해 밸런스 조정 비용을 줄였습니다.",
            "초기 구조는 복잡해졌지만, 이후 **몬스터 추가와 설정 변경 범위**를 줄였습니다.",
          ],
        },
        {
          title: "문제가 생기기 전에 구조를 결정한 예방 설계.",
          body: [
            "전투 효과가 늘어날수록 함수 수정이 반복될 구조를 미리 예상했습니다.",
            "효과 정보를 데이터 객체로 묶고 **처리 진입점**을 통일해 확장에 대비했습니다.",
          ],
        },
      ],
      problem: [
        {
          title: "설계 목표가 코드에 완전히 반영되지 않은 점.",
          body: [
            "팩토리 선택 분기가 남아, 신규 몬스터마다 Spawner 수정이 필요했습니다.",
            "구조 설계에 집중해 **데이터 기반 확장 목표**를 끝까지 검증하지 못했습니다.",
          ],
        },
        {
          title: "구조 설계에 집중해 게임 완성도 확인이 늦어진 점.",
          body: [
            "확장성 있는 구조에 집중해 플레이 재미와 밸런스 확인이 늦어졌습니다.",
            "좋은 코드 구조가 곧 **좋은 게임 경험**은 아님을 체감했습니다.",
          ],
        },
      ],
      try: [
        {
          num: 1,
          title: "프로토타입 우선, 구조는 두 번째로.",
          body: "조작감과 재미를 먼저 확인한 뒤, 검증된 요구에 맞춰 구조를 단계적으로 적용해보려 합니다.",
        },
        {
          num: 2,
          title: "테스트 씬 분리로 기능 단독 검증.",
          body: "스폰, 전투 효과, 스테이지 흐름을 독립 테스트 씬에서 빠르게 검증해보려 합니다.",
        },
        {
          num: 3,
          title: "Factory 매핑을 데이터 기반으로 전환.",
          body: "몬스터 선택 분기를 반복문과 ID 매핑 구조로 바꿔, Spawner 수정 없이 확장되도록 개선해보려 합니다.",
        },
      ],
    },
  },
  {
    id: "p2",
    seed: 13,
    name: "BANG! Online",
    genre: "온라인 멀티플레이 보드게임",
    year: "2025",
    desc: "보드게임 BANG!의 실시간 온라인 멀티플레이 구현",
    tags: ["RPC", "DOTween", "Photon Fusion"],
    overview: {
      subtitle: "보드게임 BANG!의 실시간 온라인 멀티플레이 구현",
      keyVisual: "./asset/bang-online/title.png",
      links: {
        repository: "https://github.com/kjh7568/Bang",
        gameplay: "https://www.youtube.com/watch?v=sMGnw4uveAE",
      },
      meta: {
        genre: "온라인 멀티플레이 보드게임",
        duration: "2025.05.19 ~ 2025.05.29 (11일)",
        team: "4인 팀",
        environment: ["Unity 2022.3.16f1 LTS", "JetBrains Rider", "GitHub Desktop"],
      },
      intent: [
        { label: "목표",       value: "보드게임 BANG!의 핵심인 **'누구도 상대의 패를 모르는 심리전'**을 온라인에서 그대로 살려내는 것이었습니다." },
        { label: "핵심 구조",  value: "보안관·무법자·배신자 역할이 **비밀리에 배정**되어, 내 편을 모르는 채로 매 턴마다 플레이어의 행동을 통해 판단합니다." },
        { label: "담당 역할",  value: "P2P 구조에서 **Broadcaster·Server 통신 레이어를 전담 설계**하고, 카드 기능·역할 배정·승리 판정을 구현했습니다." },
        { label: "의도된 감정", value: "오프라인 보드게임 특유의 **긴장감과 의심의 재미**를 온라인 멀티플레이로 이식하는 것이 이 프로젝트의 출발점이었습니다." },
      ],
      techChips: ["Unity 2022 LTS", "Photon Fusion", "NetworkBehaviour", "[Networked] Field Sync", "RPC", "ScriptableObject", "DoTween"],
    },
    features: [
      {
        num: 1,
        title: "방 코드 하나로 같은 테이블에",
        desc: "방 번호만 공유하면 누구든 바로 참가할 수 있습니다. 닉네임이 실시간 동기화되며, 멤버가 모두 모이는 순간 게임을 시작할 수 있습니다.",
        image: "./asset/bang-online/feature-1.png",
      },
      {
        num: 2,
        title: "아무도 모르는 내 역할",
        desc: "게임 시작과 동시에 역할이 나에게만 보이게 배정됩니다. 누가 내 편인지 모른 채 턴이 시작되고, 상대의 행동이 유일한 단서가 됩니다.",
        image: "./asset/bang-online/feature-2.png",
      },
      {
        num: 3,
        title: "누구를 쏠지가 곧 전략이다",
        desc: "뱅! 카드로 원하는 상대를 직접 골라 공격합니다. 상대는 빗나감 카드로 막을지, 피해를 감수할지 선택해야 합니다.",
        image: "./asset/bang-online/feature-3.gif",
      },
    ],
    featuresVideo: "https://www.youtube.com/watch?v=sMGnw4uveAE",
    challenges: [
      {
        // SECTION C — 구조 설계 / 닉네임 동기화
        title: "닉네임 동기화 구조 재설계",
        subtitle: "도착 순서 의존을 끊고 통신 중계 컴포넌트 스폰을 기다리는 비동기 구조로 전환",
        media: {
          before: {
            src: "./asset/bang-online/TS1_Before.png",
            label: "해결 전",
            note: "닉네임이 한 칸씩 밀림 + 인게임 진입 시 튕김",
            caption: "도착 순서에 따라 슬롯이 어긋났고, 씬 전환 시 클라이언트가 강제 종료되었습니다.",
          },
          after: {
            src: "./asset/bang-online/TS1_After.png",
            label: "해결 후",
            note: "어떤 순서로 들어와도 정확한 매핑",
            caption: "PlayerRef를 키로 매핑하고, 통신 중계 컴포넌트 스폰을 기다린 뒤 RPC를 호출합니다.",
          },
        },

        problem:
            "대기방에서 4명의 닉네임이 **한 칸씩 밀려 표시**되고, " +
            "인게임 진입 시 **NullReference로 클라이언트가 강제 종료**되었습니다.",

        cause:
            "닉네임을 **표시용 목록에 도착 순서대로 쌓는 구조**라 RPC 도착 순서가 어긋나면 슬롯이 밀렸고, " +
            "통신 중계 컴포넌트가 스폰되기 전 RPC를 호출하면 Null 참조가 발생했습니다.",

        alternatives: [
          {
            label: "대안 1",
            title: "서버 락 기반 큐 동기화",
            body:
                "OnPlayerJoined마다 락으로 닉네임 RPC 순서를 강제합니다. " +
                "씬 전환 시 같은 타이밍 어긋남이 재발합니다.",
          },
          {
            label: "대안 2",
            title: "PlayerRef 키 매핑 + 비동기 대기",
            body:
                "PlayerRef로 직접 매핑해 순서 의존을 끊고, " +
                "통신 중계 컴포넌트 스폰을 기다린 뒤 RPC를 호출합니다. " +
                "인게임에서는 호스트 매핑을 일괄 캐시합니다.",
            chosen: true,
          },
        ],

        why: [
          "**순서 무관**: PlayerRef를 키로 쓰면 RPC 도착 순서가 어떻든 정확히 매핑됩니다.",
          "**타이밍 어긋남 해소**: 통신 중계 컴포넌트 스폰을 대기해 Null 참조를 차단합니다.",
        ],

        tradeoff: [
          "**지연**: 클라이언트 진입 시마다 통신 중계 컴포넌트 스폰을 잠시 대기합니다.",
          "**제약**: UI 표시용 목록과 키 매핑이 공존해 자료구조를 완전히 통일하지 못했습니다.",
        ],

        results: [
          { metric: "한 칸 밀림 → 정확 매핑",   label: "닉네임 슬롯 정합성" },
          { metric: "발생 → 0건",               label: "씬 전환 시 NullReference" },
          { metric: "호스트 단독 → 전원 공유",  label: "인게임 닉네임 보유 범위" },
        ],

        code: {
          caption:
              "클라이언트가 통신 중계 컴포넌트의 스폰을 비동기로 기다린 뒤 PlayerRef와 함께 닉네임을 전송하고, " +
              "호스트가 PlayerRef를 키로 매핑한 다음 모든 클라이언트에 일괄 브로드캐스트하는 흐름입니다.",
          files: [
            {
              name: "Server.cs",
              lang: "C#",
              highlightLines: [11, 14, 17, 20],
              body:
                  `// 통신 중계 컴포넌트 스폰을 기다린 뒤 닉네임 RPC를 호출합니다.
using System.Threading.Tasks;
using Fusion;
using UnityEngine;

public partial class Server : MonoBehaviour, INetworkRunnerCallbacks
{
    public void OnConnectedToServer(NetworkRunner runner)
    {
        // 콜백 안에서 바로 RPC를 부르면 통신 중계 컴포넌트가 아직 없을 수 있어, async 메서드로 분리합니다.
        SyncNickName(runner.LocalPlayer);
    }

    public async void SyncNickName(PlayerRef playerRef)
    {
        // 통신 중계 컴포넌트가 스폰될 때까지 프레임을 양보하며 대기합니다.
        var broadcaster = await WaitForBroadcasterAsync();

        // 닉네임과 함께 PlayerRef를 같이 보내, 호스트가 키 기반으로 매핑할 수 있게 합니다.
        Broadcaster.Instance.RPC_SendMyNickName2Server(Player.LocalPlayer.BasicStat.nickName, playerRef);
    }

    public async Task<Broadcaster> WaitForBroadcasterAsync()
    {
        Broadcaster broadcaster = null;
        while (broadcaster == null)
        {
            await Task.Yield();
            broadcaster = FindObjectOfType<Broadcaster>();
        }
        return broadcaster;
    }
}`,
            },
            {
              name: "Broadcaster.cs",
              lang: "C#",
              highlightLines: [11, 15, 35, 43],
              body:
                  `// PlayerRef를 키로 닉네임을 매핑하고 모든 클라이언트에 전달합니다.
using System.Collections.Generic;
using Fusion;

public partial class Broadcaster : NetworkBehaviour
{
    [Rpc(RpcSources.All, RpcTargets.StateAuthority)]
    public void RPC_SendMyNickName2Server(string nickname, PlayerRef playerRef)
    {
        // 도착 순서에 의존하지 않도록 PlayerRef로 직접 매핑합니다.
        Player.GetPlayer(playerRef).BasicStat.nickName = nickname;
        Server.Instance.nicknameBuffer.Add(nickname);

        // 전체 클라이언트에 현재까지 모인 닉네임을 한 번에 알립니다.
        RPC_SetNickNameUi(Server.Instance.nicknameBuffer.ToArray());
    }

    [Rpc(RpcSources.StateAuthority, RpcTargets.All)]
    public void RPC_SetNickNameUi(string[] nicknames)
    {
        FindObjectOfType<WatingSetting>()?.UpdateNicknameTexts(nicknames);
    }

    // 인게임 진입 후 호스트가 보유한 모든 매핑을 요청자에게 일괄 전달합니다.
    [Rpc(RpcSources.All, RpcTargets.StateAuthority)]
    public void RPC_RequestAllNicknames(PlayerRef requester)
    {
        List<PlayerRef> refs = new();
        List<string> nicks = new();
        foreach (var p in Player.ConnectedPlayers)
        {
            refs.Add(p.playerRef);
            nicks.Add(p.BasicStat.nickName);
        }
        RPC_ReceiveAllNicknames(requester, refs.ToArray(), nicks.ToArray());
    }

    [Rpc(RpcSources.StateAuthority, RpcTargets.All)]
    public void RPC_ReceiveAllNicknames(PlayerRef requester, PlayerRef[] refs, string[] nicks)
    {
        if (Runner.LocalPlayer != requester) return;
        for (int i = 0; i < refs.Length; i++)
            UIManager.NicknameCache[refs[i]] = nicks[i];
    }
}`,
            },
          ],
        },
      },
      {
        // SECTION D — 구조 설계 / 의존성
        title: "RPC 통신 구조 재설계",
        subtitle: "분산된 RPC를 단일 진입점과 [Networked] 필드 동기화로 정리",
        media: {
          before: {
            src: "./asset/bang-online/TS2_Before.png",
            label: "해결 전",
            note: "HP가 서버/클라에서 어긋남",
            caption: "RPC가 여러 클래스에 흩어져 있고, 기능마다 새 RPC를 작성해야 했습니다.",
          },
          after: {
            src: "./asset/bang-online/TS2_After.png",
            label: "해결 후",
            note: "필드 선언만으로 자동 동기화",
            caption: "[Networked] 필드와 단일 진입점으로 통신 책임을 분리했습니다.",
          },
        },

        problem:
          "기능이 늘수록 **HP 같은 공유 데이터가 서버/클라에서 불일치**했고, " +
          "어떤 RPC가 어느 값을 갱신했는지 추적이 어려워 **버그 하나에 하루 이상**이 들었습니다.",

        cause:
          "**필요할 때마다 RPC로 받아 캐싱하는 방식**이라 같은 값을 갱신하는 RPC가 여러 클래스에 흩어졌고, " +
          "**권한 분리 없이 서버/클라가 같은 필드를 각자 수정**해 상태가 어긋났습니다.",

        alternatives: [
          {
            label: "대안 1",
            title: "기존 RPC 구조 + 캐싱 보정",
            body:
              "동기화가 깨지는 지점마다 보정 RPC를 추가합니다. " +
              "일정 손실은 적지만 기능이 늘 때마다 보정 RPC도 함께 누적됩니다.",
          },
          {
            label: "대안 2",
            title: "[Networked] 필드 + 진입점 단일화",
            body:
              "공유 상태는 [Networked] 필드로, RPC는 액션 트리거로만 남기고, " +
              "진입점을 통신 중계 컴포넌트 한 곳으로 모읍니다.",
            chosen: true,
          },
        ],

        why: [
          "**자동 동기화**: State Authority 갱신이 모든 클라로 전파돼 보정 코드가 사라집니다.",
          "**단일 진입점**: 모든 RPC가 한 파일에 모여 통신 흐름을 한 곳에서 추적할 수 있습니다.",
        ],
        tradeoff: [
          "**비대화**: 모든 RPC가 통신 중계 컴포넌트 한 클래스에 모여 파일이 비대해졌습니다.",
          "**권한 분기**: 상태 갱신 코드마다 서버/클라 권한 분기를 명시해야 합니다.",
        ],

        results: [
          { metric: "RPC 2~3개 → 필드 1줄", label: "신규 동기화 1건 작성 비용" },
          { metric: "다수 → 0줄",            label: "서버/클라 상태 보정 코드" },
          { metric: "분산 → 단일 클래스",    label: "RPC 통신 진입점" },
        ],

        code: {
          caption:
            "Player에 [Networked] 필드를 선언하고, Broadcaster가 State Authority 권한으로 값을 갱신하는 구조입니다. " +
            "필드 한 줄로 동기화가 끝나므로, 새 기능이 추가될 때 RPC를 새로 작성할 필요가 없어졌습니다.",
          files: [
            {
              name: "Player.cs",
              lang: "C#",
              highlightLines: [5, 11, 26, 28],
              body:
`// [Networked] 필드 동기화를 담당하는 플레이어 본체입니다.
using Fusion;
using UnityEngine;

public class Player : NetworkBehaviour
{
    [SerializeField] private PlayerInGameStat playerInGameStat;
    public PlayerInGameStat InGameStat => playerInGameStat;

    // 필드 한 줄을 선언하면 State Authority의 변경이 모든 클라이언트로 자동 전파됩니다.
    [Networked] public int SyncPlayerHp { get; set; }

    public static Player LocalPlayer;
    public PlayerRef playerRef;

    public override void Spawned()
    {
        playerRef = Object.InputAuthority;

        if (Object.HasInputAuthority)
        {
            LocalPlayer = this;
        }

        // 초기값은 서버(State Authority)만 세팅합니다. 이후 동기화는 Fusion이 담당합니다.
        if (Runner.IsServer)
        {
            SyncPlayerHp = playerInGameStat.hp;
        }
    }
}`,
            },
            {
              name: "Broadcaster.cs",
              lang: "C#",
              highlightLines: [17, 22, 29],
              body:
`// 모든 RPC의 단일 진입점입니다.
using Fusion;
using UnityEngine;

public class Broadcaster : NetworkBehaviour
{
    public static Broadcaster Instance;

    public override void Spawned()
    {
        Instance = this;
        DontDestroyOnLoad(gameObject);
    }

    // 공격 처리 — 서버에서 [Networked] 필드만 갱신하면 모든 클라에 자동 반영됩니다.
    [Rpc(RpcSources.All, RpcTargets.All)]
    public void RPC_NotifyBang(PlayerRef attackRef, PlayerRef targetRef)
    {
        if (Runner.IsServer)
        {
            // 동기화는 이 한 줄로 끝납니다. 별도 보정 RPC가 필요 없습니다.
            Player.GetPlayer(targetRef).SyncPlayerHp--;
            RPC_PlayerHpSync();
        }
    }

    // UI 갱신만 트리거합니다. 값 자체는 [Networked] 필드가 이미 들고 있습니다.
    [Rpc(RpcSources.StateAuthority, RpcTargets.All)]
    public void RPC_PlayerHpSync()
    {
        foreach (var player in Player.ConnectedPlayers)
        {
            player.GetComponentInChildren<PlayerUI>()?.UpdatePlayerHp();
        }
    }
}`,
            },
          ],
        },
      },
    ],
    retrospective: {
      keep: [
        {
          title: "통신 호출과 권한을 한 클래스로 모은 설계.",
          body: [
            "네트워크 호출을 한 클래스에서만 관리하고 서버 권한도 함께 명시했습니다.",
            "상태가 어긋날 때 **이 파일 하나만 보면 원인이** 빠르게 잡혔습니다.",
          ],
        },
        {
          title: "카드·캐릭터·직업을 인터페이스로 분리한 설계.",
          body: [
            "역할별로 인터페이스를 두어 신규 추가가 기존 코드를 건드리지 않게 했습니다.",
            "9일 일정에서도 **확장을 막는 코드는 쓰지 않겠다는** 판단이 유효했습니다.",
          ],
        },
      ],
      problem: [
        {
          title: "체력 데이터를 두 변수에서 이중으로 갱신한 점.",
          body: [
            "자동 동기화 필드를 써도 로컬 변수를 함께 갱신하는 이중 관리가 남았습니다.",
            "**단일 소스 구조로 옮긴 뒤** 이전 구조의 잔재를 미처 정리하지 못한 게 아쉬웠습니다.",
          ],
        },
        {
          title: "승리 판정에서 직업을 이름 문자열로 비교한 점.",
          body: [
            "직업 인터페이스를 두고도 판정 로직은 이름 문자열로 직업을 식별했습니다.",
            "시간이 촉박해서 **인터페이스로 만든 약속을** 정작 핵심 로직에서 우회한 게 아쉬웠습니다.",
          ],
        },
      ],
      try: [
        {
          num: 1,
          title: "체력 변수를 자동 동기화 필드 하나로 통합",
          body: "로컬 체력 변수는 읽기 전용으로 두고, 모든 변경은 자동 동기화 필드 한 곳에서 처리해 이중 갱신과 보정 코드를 없앱니다.",
        },
        {
          num: 2,
          title: "카드 실행 로직을 각 카드 클래스에 위임",
          body: "카드 이름 기반 분기를 없애고 각 카드 클래스가 실행 로직을 직접 갖도록 전환해 새 카드 추가 시 시스템 수정을 없앱니다.",
        },
        {
          num: 3,
          title: "승리 판정을 직업 데이터 기반으로 재설계",
          body: "이름 문자열 비교를 없애고 직업 데이터의 진영 정보를 읽어 판정해 새 직업 추가 시 판정 로직 수정을 없앱니다.",
        },
      ],
    },
  },
  {
    id: "p3",
    seed: 23,
    name: "Tavern Tales",
    genre: "길드 운영 시뮬레이션 / 오토배틀러",
    year: "2026",
    desc: "선술집에서 용병을 고용하고 의뢰를 수행하는 자동 전투 길드 시뮬레이션",
    tags: ["Auto-Battle", "Grid-based Combat", "BFS 경로 탐색", "Factory Pattern"],
    overview: {
      subtitle: "선술집에서 용병을 고용하고 의뢰를 수행하는 자동 전투 길드 시뮬레이션",
      keyVisual: "./asset/tavern-tales/title.png",
      links: {
        repository: "https://github.com/kjh7568/Project_G",
        gameplay: "https://www.youtube.com/watch?v=8vv70TNvvhQ",
      },
      meta: {
        genre: "길드 운영 시뮬레이션 / 오토배틀러",
        duration: "2026.01.14 ~ 2026.03.27 (73일)",
        team: "1인 (단독 개발)",
        environment: ["Unity 6.0.3f1", "JetBrains Rider", "Fork"],
      },
      intent: [
        { label: "목표",       value: "플레이어가 용병을 단순한 전투 자원이 아닌 **관리해야 할 동료**로 느끼게 하는 것이었습니다." },
        { label: "핵심 구조",  value: "**역할군 기반 자동 전투**를 구현해, 배치 편성이 그대로 전투 결과로 이어지게 했습니다." },
        { label: "지속성 설계", value: "전투 후 부상이 유지되고, 사망한 용병은 **부활 없이는 복귀할 수 없도록** 설계했습니다." },
        { label: "의도된 감정", value: "**팀 상태를 살피며 의뢰를 고르는** 길드 운영의 책임감을 플레이의 중심에 두었습니다." },
      ],
      techChips: [
        "Unity 6",
        "C#",
        "URP",
        "Android",
        "Auto-Battle",
        "Grid-based Combat",
        "Factory Pattern",
        "BFS 경로 탐색",
        "Drag & Drop UI (uGUI)",
      ],
    },
    features: [
      {
        num: 1,
        title: "탱커가 앞에서 맞아준다",
        desc: "배치한 위치가 전투에서 그대로 살아납니다. 탱커가 앞에서 버티고 딜러가 뒤에서 치는, 편성 자체가 전략인 전투입니다.",
        image: "./asset/tavern-tales/feature-1.png",
      },
      {
        num: 2,
        title: "마나를 채워 사용하는 스킬",
        desc: "전투를 거칠수록 마나가 차오르고, 가득 찼을 때 고유 스킬이 터집니다. '지 용병 마나 다 찼다'는 그 순간을 기대하며 전투를 지켜보게 됩니다.",
        image: "./asset/tavern-tales/feature-2.gif",
      },
      {
        num: 3,
        title: "용병은 관리해야 할 동료다",
        desc: "전투가 끝나도 부상과 사망은 그대로 남습니다. 팀 상태를 살피며 의뢰를 고르는 것이 길드 운영의 핵심입니다.",
        image: "./asset/tavern-tales/feature-3.gif",
      },
    ],
    featuresVideo: "https://youtu.be/8vv70TNvvhQ",
    challenges: [
      {
        // SECTION C — Technical Challenge 01
        title: "회전 대기 구간 유닛 칸 이중 점유",
        subtitle: "이동 의도 선언 시점에 칸을 선점하는 이중 점유 구조로 시점 공백 해소",
        media: {
          before: {
            src: "./asset/tavern-tales/TS1_Before.gif",
            alt: "회전 대기 중 두 유닛이 같은 칸으로 이동하는 문제 상황",
            label: "해결 전",
            note: "회전 중 칸 비어 있음",
            caption: "회전 애니메이션 재생 중 목표 칸이 빈 것으로 판단되어 두 유닛이 동시에 이동하는 상태",
          },
          after: {
            src: "./asset/tavern-tales/TS1_After.gif",
            alt: "선점 예약으로 칸 겹침이 해소된 개선 후",
            label: "해결 후",
            note: "예약으로 칸 선점",
            caption: "이동 결정 시점에 칸을 미리 예약해 회전 중에도 겹침이 발생하지 않는 상태",
          },
        },
        problem:
          "회전 애니메이션(0.5초) 재생 중 **목표 칸이 빈 상태**로 유지되어, 인접 유닛이 같은 칸으로 이동하면서 **한 칸에 두 유닛이 동시 점유**하는 겹침이 발생했습니다.",
        cause:
          "**칸 점유 처리가 실제 이동 시작 시점에만 존재**해, 회전 구간에서 목표 칸이 빈 상태로 남아 **다른 유닛의 경로 탐색에 유효한 이동지로 포함**됐습니다.",
        alternatives: [
          {
            label: "대안 1",
            title: "회전 시간 0초 단축",
            body: "이동 결정과 실행 사이 시간 자체를 제거. 애니메이션 없이 즉시 다음 칸으로 이동.",
          },
          {
            label: "대안 2",
            title: "이동 결정 시점에 목표 칸 선점 예약",
            body: "이동 결정 즉시 목표 칸을 예약 점유로 선점, 이동 완료 시 정식 점유로 전환합니다.",
            chosen: true,
          },
        ],
        why: [
          "**UX 보존**: 회전 애니메이션은 방향 변화를 인지시키는 피드백으로, 제거 시 가독성 손실이 발생합니다.",
          "**부가 활용**: 예약 상태를 적 이동 선감지에 재사용할 수 있기 때문입니다.",
        ],
        tradeoff: [
          "**상태 증가**: 칸당 관리 상태 1개(점유) → 2개(점유 + 예약)로 늘어남.",
          "**수동 해제 책임**: 예약 해제 누락 시 칸이 영구 예약 상태로 남는 버그 가능.",
        ],
        results: [
          { metric: "있음 → 없음",  label: "동일 칸 겹침" },
          { metric: "+45줄",         label: "그리드 예약 레이어" },
          { metric: "+1 기능",       label: "적 이동 예약 감지 파생" },
        ],
        code: {
          caption: "이동 결정 시점에 칸을 선점하고 이동 완료 후 해제하는 이중 점유 흐름",
          files: [
            {
              name: "Assets/3.Script/Grid/GridSystem.cs",
              lang: "C#",
              highlightLines: [6, 9, 16],
              body:
`// 그리드의 칸 점유 상태를 관리합니다.
public class GridSystem
{
    private readonly GameObject[,] occupancy;
    // 이동 결정 시 선점 — 도착 전 다른 유닛의 진입을 막습니다.
    private readonly GameObject[,] pendingOccupancy;

    // 이동 결정 시점에 목표 칸을 선점합니다.
    public void PendingOccupy(Vector2Int pos, GameObject obj)
    {
        if (!IsValidPosition(pos)) return;
        pendingOccupancy[pos.y, pos.x] = obj;
    }

    // 이동 완료 후 예약을 해제합니다.
    public void ReleasePending(Vector2Int pos)
    {
        if (!IsValidPosition(pos)) return;
        pendingOccupancy[pos.y, pos.x] = null;
    }

    public GameObject GetPending(Vector2Int pos)
    {
        if (!IsValidPosition(pos)) return null;
        return pendingOccupancy[pos.y, pos.x];
    }

    public bool IsPending(Vector2Int pos)
    {
        if (!IsValidPosition(pos)) return false;
        return pendingOccupancy[pos.y, pos.x] != null;
    }
}`,
            },
            {
              name: "Assets/3.Script/Unit/UnitController.cs",
              lang: "C#",
              highlightLines: [21, 22, 28],
              body:
`// 자동 전투 루프 — 매 틱마다 이동 또는 공격을 결정합니다.
private IEnumerator AutoCombatLoop()
{
    while (true)
    {
        yield return null;
        if (isMoving || isActing) continue;
        DecideDestination();
        if (currentGridPos == destinationGridPos)
        {
            // 공격 처리
            // ...
        }
        else
        {
            Vector2Int nextStep = GetNextStep();
            if (nextStep == currentGridPos) continue;
            // 적이 내 사거리로 이동 중이면 대기 — 도착 시 공격으로 전환됩니다.
            if (IsEnemyMovingIntoMyRange()) continue;
            // 이동 결정 즉시 선점 — 회전(0.5초) 동안 다른 유닛 진입을 차단합니다.
            grid.Occupy(nextStep, gameObject);
            grid.PendingOccupy(nextStep, gameObject);
            lastMoveDir = nextStep - currentGridPos;
            yield return StartCoroutine(RotateTo(lastMoveDir, 0.5f));
            MoveTo(nextStep);
            yield return new WaitUntil(() => !isMoving);
            // 이동 완료 후 예약 해제 — 실점유는 MoveTo에서 처리됩니다.
            grid.ReleasePending(nextStep);
        }
    }
}`,
            },
          ],
        },
      },
      {
        // SECTION D — Technical Challenge 02
        title: "스킬 추가마다 강제되는 컨트롤러 수정",
        subtitle: "스킬 실행을 전담 클래스로 위임해 컨트롤러 수정 없이 스킬 확장 가능한 구조로 전환",
        media: {
          before: {
            src: "./asset/tavern-tales/TS2_Before.png",
            alt: "스킬 추가마다 MercenaryController를 직접 수정하는 문제 상황",
            label: "해결 전",
            note: "스킬마다 컨트롤러 직접 수정",
            caption: "스킬마다 분기가 누적되어 MercenaryController가 모든 스킬 로직의 보관소가 된 상태",
          },
          after: {
            src: "./asset/tavern-tales/TS2_After.png",
            alt: "ISkillExecutor 위임으로 컨트롤러 수정 없이 스킬 확장 가능한 개선 후",
            label: "해결 후",
            note: "Executor 추가 + Factory 1줄",
            caption: "새 스킬을 Executor 클래스 추가와 Factory 등록만으로 완성하는 상태",
          },
        },
        problem:
          "용병 스킬을 추가할 때마다 **스킬 실행 담당 함수**를 직접 수정해야 했습니다. 스킬마다 조건 처리가 누적되며 컨트롤러가 **모든 스킬 로직의 보관소**가 됐습니다.",
        cause:
          "스킬 실행 코드가 컨트롤러 안에 **직접 작성**되어 스킬과 컨트롤러가 **강하게 묶인** 구조였습니다. 새 스킬 추가가 항상 **컨트롤러 수정을 강제**하는 구조였습니다.",
        alternatives: [
          {
            label: "대안 1",
            title: "스킬 처리를 내부 함수로 분리",
            body: "스킬별 조건 처리를 내부 함수로 분리. 스킬 로직이 컨트롤러 안에 남는 구조는 유지됨.",
          },
          {
            label: "대안 2",
            title: "스킬별 전담 클래스 분리 구조 도입",
            body: "스킬마다 전담 실행 클래스를 두고 종류별로 자동 실행. 새 스킬은 전담 클래스 + 목록 1줄로 완성.",
            chosen: true,
          },
        ],
        why: [
          "**확장 비용 압축**: 전담 클래스 1개 + 목록 1줄 등록만으로 완결됩니다.",
          "**기존 스킬 안전**: 독립 파일로 분리되어 수정이 다른 스킬에 영향을 주지 않습니다.",
        ],
        tradeoff: [
          "**파일 수 증가**: 스킬당 전담 파일 1개로, 현재 10개 파일로 분산됩니다.",
          "**경유 호출**: 발동 빈도상 체감 성능 차이는 없다는 전제로 감수했습니다.",
        ],
        results: [
          { metric: "조건 분기 → 위임", label: "컨트롤러 스킬 처리 방식" },
          { metric: "0 줄",             label: "신규 스킬 시 컨트롤러 변경" },
          { metric: "+10 전담 클래스",  label: "스킬 독립 분리" },
        ],
        code: {
          caption: "스킬 이름만 알면 실행기를 자동으로 찾는 구조 — 신규 스킬은 Factory에 1줄만 추가",
          files: [
            {
              name: "SkillExecutorFactory.cs",
              lang: "C#",
              highlightLines: [13, 14, 15, 16, 17],
              body:
`// 스킬 이름으로 해당 Executor를 찾아주는 레지스트리.
// 새 스킬 추가 시 여기에 Register 한 줄만 추가하면 됨.
// 컨트롤러는 건드리지 않아도 됨.
public static class SkillExecutorFactory
{
    private static readonly Dictionary<string, ISkillExecutor> registry
        = new Dictionary<string, ISkillExecutor>();
    // 등록되지 않은 스킬이 들어왔을 때 사용할 기본 실행기.
    private static readonly ISkillExecutor defaultExecutor = new DamageSkillExecutor();
    static SkillExecutorFactory()
    {
        // 용병 스킬 등록
        Register("잔혹한 대가",     new BalgasSkillExecutor());
        Register("성벽의 일격",     new BastianSkillExecutor());
        Register("마력의 소용돌이", new NieSkillExecutor());
        Register("궤적의 화살",     new BeccaSkillExecutor());
        Register("락온",            new YeonhwaSkillExecutor());
        // 몬스터 스킬 등록
        Register("방패 강타",   new GoblinShieldBearerSkillExecutor());
        Register("돌격",        new GoblinChargerSkillExecutor());
        Register("불화살",      new GoblinArcherSkillExecutor());
        Register("분쇄",        new OrcWarriorSkillExecutor());
        Register("저주의 안개", new OrcShamanSkillExecutor());
    }
    public static void Register(string skillName, ISkillExecutor executor)
    {
        registry[skillName] = executor;
    }
    // 스킬 이름으로 Executor를 찾아 반환.
    // 등록되지 않은 이름이라면 기본 실행기(단순 데미지)를 반환.
    public static ISkillExecutor Get(string skillName)
    {
        if (skillName != null && registry.TryGetValue(skillName, out var executor))
            return executor;
        return defaultExecutor;
    }
}`,
            },
            {
              name: "MercenaryController.cs",
              lang: "C#",
              highlightLines: [14, 15],
              body:
`// 공격 실행. 마나가 꽉 찼으면 스킬, 아니면 일반 공격.
protected override void ExecuteAttack()
{
    var stat = mercenary.Stat;
    if (mercenary.IsManaFull && stat.Skill != null)
    {
        OnSkill?.Invoke();
        // 스킬 실행에 필요한 정보를 컨텍스트에 담음.
        var context = new SkillContext(
            mercenary, targetObject, currentGridPos,
            grid, stat.Skill, RaiseCombatEvent);
        // 스킬 이름으로 Executor를 찾아 실행을 넘김.
        // 스킬 로직과 무관하게 컨트롤러는 이 두 줄만 알면 됨.
        var executor = SkillExecutorFactory.Get(stat.Skill.Name);
        executor.Execute(context);
        mercenary.ConsumeMana();
    }
    else
    {
        // 마나가 없으면 일반 공격.
        OnAttack?.Invoke();
        var combatEvent = DamageCalculator.CreateNormalAttackEvent(
            mercenary, targetObject, mercenary.AttackPower,
            stat.CriticalChance, stat.CriticalDamage);
        RaiseCombatEvent(combatEvent);
    }
}`,
            },
          ],
        },
      },
    ],
    retrospective: {
      keep: [
        {
          title: "체력을 숫자가 아닌 상태로 다룬 설계.",
          body: [
            "세 단계(경상·중상·사망)로 '용병을 보낼 수 없다' 판단을 직관적으로 만들었습니다.",
            "**플레이어가 읽을 언어**로 바꿔야 한다는 생각이 먼저였습니다.",
          ],
        },
        {
          title: "장비 화면의 책임을 둘로 쪼갠 분리.",
          body: [
            "목록·정보창·인벤토리 구독을 역할별로 두 패널로 나눴습니다.",
            "무거워진 시점에 다음 변경이 **더 어려워질 것 같다**는 생각이 들었습니다.",
          ],
        },
      ],
      problem: [
        {
          title: "특정 용병만 쓸 수 있는 스킬 구조.",
          body: [
            "스킬 안에 용병 종류 분기가 들어가 다른 용병은 같은 스킬을 쓸 수 없습니다.",
            "추상화를 만들어 두고도 그 안에서 **스스로 구멍을 낸 게** 나중에야 보였습니다.",
          ],
        },
        {
          title: "스킬 대상을 정하는 규칙이 여러 곳에 흩어진 구조.",
          body: [
            "대상 선택 담당자가 있는데도 각 스킬이 자기 안에서 다시 걸러냅니다.",
            "인터페이스가 있어도 **우회할 수 있다면 약속이 아니라는 생각**이 들었습니다.",
          ],
        },
      ],
      try: [
        {
          num: 1,
          title: "디버프를 한 줄로 쌓아 관리",
          body: "곱하기 누적 대신 효과 목록으로 관리합니다. 해제 순서에 상관없이 남은 효과만 반영합니다.",
        },
        {
          num: 2,
          title: "유닛의 상태를 한 곳에서 통제",
          body: "멈춤·이동·공격을 상태로 명시해 흐름을 가둡니다. 스턴이 걸리면 진행 중인 동작도 그 자리에서 멈춥니다.",
        },
        {
          num: 3,
          title: "스킬 대상을 한 곳에서 결정",
          body: "대상 선택을 한 진입점으로 모아 미리 전달합니다. 각 스킬은 어떤 효과를 줄지에만 집중합니다.",
        },
      ],
    },
  },
];

// =========================================================
// Other projects — shown as a 4-column grid below the main
// project navigation. Just year / genre / name.
// =========================================================
window.OTHER_PROJECTS = [
  { name: "Hive Survivor",  genre: "2D 탑다운 / 뱀서라이크",      year: "2025" },
  { name: "Legend of Gem",  genre: "3D 핵앤슬래시 액션 RPG",      year: "2025" },
  { name: "Augment Zero",   genre: "FPS / 로그라이크",             year: "2025" },
  { name: "Clone Puzzle",   genre: "퍼즐 플랫포머",                year: "2026" },
];

// =========================================================
// Tech Stack — 4 groups.
// Each item has a `level` controlling its visual weight:
//   "hero" — the column's headline skill (Level 1, exactly 1 per column)
//   "sub"  — secondary skill (Level 2, sub-heading style, same across columns)
// Bullets under each item = Level 3 (supporting detail).
// =========================================================
window.TECH_STACK = [
  {
    eyebrow: "01 · CORE",
    desc: "전 프로젝트의 메인 엔진 / 언어 / 설계 패턴",
    items: [
      {
        level: "hero",
        name: "Unity 2022 LTS · Unity 6",
        usages: ["전 프로젝트 메인 엔진"],
      },
      {
        level: "sub",
        name: "C# / .NET",
        usages: ["재사용 가능한 구조 설계"],
      },
      {
        level: "sub",
        name: "디자인 패턴",
        usages: [
          "Augment Zero : 보스 AI - FSM",
          "유니모 : 몬스터 생성 - 팩토리 메서드",
          "TavernTales : 기물 스킬 - 팩토리",
          "Legend of Gem : 스킬 젬 시스템 - 컴포넌트",
        ],
      },
      {
        level: "sub",
        name: "인터페이스 기반 설계",
        usages: [
          "Hive Survivor : 패시브 9종",
          "유니모 : IDamageable",
          "TavernTales : ISkillExecutor",
        ],
      },
    ],
  },
  {
    eyebrow: "02 · GRAPHICS",
    desc: "URP 파이프라인 / 트랜지션 / 이펙트",
    items: [
      {
        level: "hero",
        name: "URP / URP 2D",
        usages: [
          "Legend of Gem : PC 3D 렌더링",
          "Augment Zero : PC 3D 렌더링",
          "Hive Survivor · Clone Puzzle : 2D 최적화",
        ],
      },
      {
        level: "sub",
        name: "DOTween",
        usages: [
          "BANG! Online : UI 트랜지션",
          "Augment Zero : 무기 UI 팝업",
        ],
      },
      {
        level: "sub",
        name: "Particle / VFX",
        usages: [
          "Legend of Gem : 피격 시 피 튀김 연출",
          "Legend of Gem : 스킬 이펙트",
        ],
      },
    ],
  },
  {
    eyebrow: "03 · NETWORK & DATA",
    desc: "멀티플레이 동기화 / 인증 / 데이터 드리븐",
    items: [
      {
        level: "hero",
        name: "Photon Fusion",
        usages: ["BANG! Online : 룸 매칭, [Networked] 기반 상태 동기화"],
      },
      {
        level: "sub",
        name: "RPC / NetworkedVar",
        usages: ["BANG! Online : 이벤트 통신, 역할별 권한 검증"],
      },
      {
        level: "sub",
        name: "JSON / CSV 데이터 드리븐",
        usages: [
          "Hive Survivor : 장비 테이블",
          "Legend of Gem : 아이템 옵션",
          "TavernTales : 풍병, 몬스터 데이터",
        ],
      },
    ],
  },
  {
    eyebrow: "04 · TOOLS & PIPELINE",
    desc: "에디터 워크플로우 / 형상관리 / 빌드 배포",
    items: [
      {
        level: "hero",
        name: "Git / GitHub Flow",
        usages: [
          "BANG! Online : Git Flow 활용",
          "TavernTales : 46개 피처 브랜치",
        ],
      },
      {
        level: "sub",
        name: "ScriptableObject",
        usages: [
          "Augment Zero : 증강 모듈",
          "Clone Puzzle : 스테이지, 오디오 데이터",
        ],
      },
      {
        level: "sub",
        name: "Android · iOS 빌드",
        usages: [
          "TavernTales : Android APK 47.6MB",
          "Clone Puzzle : Android APK 59.8MB",
          "유니모 : 멀티플랫폼 빌드",
        ],
      },
    ],
  },
];
