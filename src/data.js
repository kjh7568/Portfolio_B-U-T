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
  {
    id: "p3",
    seed: 11,
    name: "Clone Puzzle",
    genre: "퍼즐 플랫포머",
    year: "2026",
    desc: "혼자서 둘이 되는 시간차 협력 퍼즐 플랫포머",
    tags: ["URP 2D", "Physics2D", "DOTween", "Unity Input System"],
    overview: {
      subtitle: "혼자서 둘이 되는 시간차 협력 퍼즐 플랫포머",
      keyVisual: "./asset/clone-puzzle/title.png",
      links: {
        repository: "https://github.com/kjh7568/Clone-Puzzle",   // 소스 코드 URL
        gameplay: "https://www.youtube.com/watch?v=H0rjVcHeFKU",     // 플레이 영상 URL
      },
      meta: {
        genre: "퍼즐 플랫포머",
        duration: "2026.04.15 ~ 2026.04.27 (13일)",
        team: "1인 (단독 개발)",
        environment: ["Unity 6 (6000.3.6f1)", "JetBrains Rider", "Fork"],
      },
      intent: [
        { label: "목표",       value: "혼자서도 **협력 퍼즐의 쾌감**을 느낄 수 있는 경험을 만드는 것입니다." },
        { label: "핵심 구조",  value: "플레이어의 행동을 **프레임 단위로 녹화**해, 클론으로 재생되는 **시간차 협력**을 구현했습니다." },
        { label: "디자인",     value: "기믹 조합으로 매 스테이지마다 **어떻게 써야 하지?**라는 발견을 반복하게 했습니다." },
        { label: "의도된 감정", value: "정답을 스스로 설계하는 과정에서 **창작의 성취감**이 남도록 의도했습니다." },
      ],
      techChips: [
        "Unity 6",
        "URP 2D",
        "Physics2D",
        "DOTween",
        "ScriptableObject",
        "Interface-driven Architecture",
        "Unity Input System",
      ],
    },
    features: [
      {
        num: 1,
        title: "내 행동이 클론이 됩니다",
        desc: "한 번의 플레이가 녹화되어 클론으로 재생됩니다. 과거의 내가 지금의 나를 돕는 시간차 협력 구조입니다.",
        image: "./asset/clone-puzzle/feature-1.gif",
      },
      {
        num: 2,
        title: "매 스테이지, 새로운 발견",
        desc: "저울 · 버튼 · 물체 등 기믹마다 규칙이 다릅니다. 매 스테이지마다 새로운 조합을 발견하는 즐거움이 있습니다.",
        image: "./asset/clone-puzzle/feature-2.gif",
      },
      {
        num: 3,
        title: "내가 직접 짜는 팀 전략",
        desc: "클론과 나의 행동 순서를 직접 설계합니다. 정답이 주어지지 않는, 풀이 설계의 성취감을 의도했습니다.",
        image: "./asset/clone-puzzle/feature-3.gif",
      },
    ],
    featuresVideo: "https://youtu.be/H0rjVcHeFKU",
    // Section C / D — Technical Challenges.
    // Each entry follows the new SOLUTION block model:
    //   alternatives: [{ label, title, body }, { label, title, body, chosen: true }]
    //   why:      한 줄 (자연 줄바꿈으로 2줄까지)
    //   tradeoff: 한 줄, 영문 placeholder
    challenges: [
      {
        // SECTION C — Technical Challenge 01
        title: "저울/도르레 스택 무게 합산",
        subtitle: "스택 구조에서도 모든 무게를 누락 없이 합산하도록 개선",
        media: {
          before: {
            src: "./asset/clone-puzzle/TS1_Before.gif",
            alt: "무게가 누락되는 저울 기믹 문제 상황",
            label: "해결 전",
            note: "위쪽 무게 누락",
            caption: "위쪽 물체의 무게가 누락되어 저울 반응이 의도와 다르게 보이던 상태",
          },
          after: {
            src: "./asset/clone-puzzle/TS1_After.gif",
            alt: "스택 무게가 합산되는 저울 기믹 개선 후",
            label: "해결 후",
            note: "스택 무게 합산",
            caption: "스택된 물체의 무게를 합산해 기믹 결과가 예측 가능하게 바뀐 상태",
          },
        },
        problem:
          "**맨 아래 무게만 인식**하고, 플레이어나 다른 물체가 박스 위에 오르는 경우에도 **위쪽 무게가 누락**됐습니다.",
        cause:
          "**1-Step 검사 구조**로, 각 무게 소스가 바로 아래 ScalePlatform에만 등록되어 **상단 무게가 누락**됐습니다.",
        alternatives: [
          {
            label: "대안 1",
            title: "접촉 이벤트 그래프",
            body: "박스 접촉 이벤트로 '얹힘/떨어짐' 그래프를 유지하고, 루트가 따라가며 무게를 합산.",
          },
          {
            label: "대안 2",
            title: "위쪽 OverlapBox 후 합산",
            body: "저울에 닿은 박스만 위쪽 OverlapBox로 무게를 더해 Register 호출. FixedUpdate마다 폴링.",
            chosen: true,
          },
        ],
        why: [
          "이벤트 손실이 구조적으로 없는 **폴링 구조**이기 때문입니다.",
          "**기존 Platform 코드 변경 없이** 스택·소스 종류를 확장할 수 있기 때문입니다.",
        ],
        tradeoff: [
          "**비용**: FixedUpdate마다 OverlapBoxAll 2회 호출.",
          "**제약**: 2단 스택까지만 정확하며, 2단 이상 적재할 상황이 없다는 전제로 감수했습니다.",
        ],
        results: [
          { metric: "1단 → 2단",     label: "스택 무게 인식" },
          { metric: "0 줄",          label: "Platform 코드 변경" },
          { metric: "+1 Component",  label: "새 무게 소스 추가 비용" },
        ],
        code: {
          filename: "Assets/3.Script/Interaction/ScaleWeightSource.cs",
          language: "csharp",
          caption: "저울 위 박스가 자기 위쪽 한 단계를 OverlapBox로 합산해 플랫폼에 등록",
          highlightLines: [27],
          body:
`// 저울 위에 올라간 물체의 무게를 계산해서 플랫폼에 전달하는 클래스입니다.
public class ScaleWeightSource : MonoBehaviour
{
    // 내 무게와 위에 얹힌 무게를 함께 계산합니다.
    // 매 프레임 확인해서 충돌 이벤트 누락을 피했습니다.
    private void FixedUpdate()
    {
        // 들려 있는 동안은 저울에서 제외합니다.
        if (_carryable != null && _carryable.IsCarried)
        {
            Unregister();
            return;
        }

        // 아래에 다른 박스가 없을 때만 저울에 등록합니다.
        ScalePlatform found = FindScalePlatformBelow();

        if (found != null)
        {
            // 다른 저울로 이동했다면 이전 등록을 먼저 해제합니다.
            if (found != _currentPlatform)
            {
                Unregister();
                _currentPlatform = found;
            }
            // 스택 전체 무게를 한 번에 넘겨줍니다.
            found.Register(this, GetWeight() + GetWeightOnTop());
        }
        else
        {
            Unregister();
        }
    }

    // 바로 위 한 단계만 확인해 얹힌 무게를 더합니다.
    // 이 프로젝트에서는 2단 스택까지만 필요했습니다.
    private int GetWeightOnTop()
    {
        Bounds b = _collider.bounds;
        Vector2 center = new Vector2(b.center.x, b.max.y + 0.1f);
        Vector2 size   = new Vector2(b.size.x * 0.8f, 0.2f);

        Collider2D[] hits = Physics2D.OverlapBoxAll(center, size, 0f);
        int total = 0;
        foreach (Collider2D hit in hits)
        {
            if (hit.gameObject == gameObject) continue;
            // 들려 있는 박스는 계산에서 제외합니다.
            ICarryable carryable = hit.GetComponent<ICarryable>();
            if (carryable != null && carryable.IsCarried) continue;
            ScaleWeightSource ws = hit.GetComponent<ScaleWeightSource>();
            if (ws != null) total += ws.GetWeight();
        }
        return total;
    }
}`,
        },
      },
      {
        // SECTION D — Technical Challenge 02
        title: "입력 녹화/재생 결정론",
        subtitle: "실행 순서 의존을 제거해 클론 입력을 100% 일치시키도록 개선",
        media: {
          before: {
            src: "./asset/clone-puzzle/TS2_Before.gif",
            alt: "클론 입력 재생이 어긋나는 문제 상황",
            label: "해결 전",
            note: "입력 소비 순서에 따라 위치 불일치",
            caption: "입력 소비 순서에 따라 클론이 같은 행동을 다르게 재생하던 상태",
          },
          after: {
            src: "./asset/clone-puzzle/TS2_After.gif",
            alt: "클론 입력 재생이 일치하는 개선 후",
            label: "해결 후",
            note: "녹화/소비 분리로 동일 위치 재생",
            caption: "녹화용 입력과 소비용 입력을 분리해 클론 행동이 일관되게 재생되는 상태",
          },
        },
        problem:
          "점프·인터랙트처럼 **누른 순간 한 번**만 인식하는 입력에서 클론이 같은 입력을 **다르게 재생**하는 현상이 있었습니다.",
        cause:
          "녹화용·소비용 플래그를 **하나의 변수**로 공유해, Actor가 먼저 소비하면 같은 프레임의 녹화 단계가 false를 기록하는 **실행 순서 의존**이 원인이었습니다.",
        alternatives: [
          {
            label: "대안 1",
            title: "단일 플래그 + 실행 순서 고정",
            body: "단일 플래그를 유지하고 [녹화 → 소비] 실행 순서를 Unity 프로젝트 설정으로 고정.",
          },
          {
            label: "대안 2",
            title: "녹화용 / 소비용 플래그 분리",
            body: "입력 1회당 _jumpPressed(소비용)와 _jumpRecord(프레임 끝 초기화)를 동시에 set — 녹화·소비 시점 독립.",
            chosen: true,
          },
        ],
        why: [
          "외부 설정이 아닌 **컴포넌트 자체로 결정론 보증**.",
          "**IInputProvider 시그니처 보존**: Actor·Playback 변경 0줄.",
        ],
        tradeoff: [
          "**비용**: 입력 액션당 bool 필드 2개 (점프 → _jumpPressed + _jumpRecord).",
          "**제약**: 새 입력마다 두 필드 set 필수이며, 누락 시 입력이 조용히 사라짐.",
        ],
        results: [
          { metric: "부분 손실 → 100%", label: "클론 재생 일치율" },
          { metric: "0 줄",              label: "외부 코드 변경" },
          { metric: "있음 → 없음",       label: "실행 순서 의존" },
        ],
        code: {
          caption: "같은 입력 1회당 소비용/녹화용 두 필드를 동시에 set — 호출 순서와 무관하게 동일 결과",
          files: [
            {
              name: "Assets/3.Script/Input/InputRecorder.cs",
              lang: "C#",
              highlightLines: [40],
              body:
`// 플레이어 입력을 녹화하면서 Actor에게도 같은 입력을 제공하는 클래스입니다.
public class InputRecorder : MonoBehaviour, IInputProvider, IRecordable
{
    // 입력을 소비할 값과 녹화에 남길 값을 따로 둡니다.
    // ConsumeXxx()가 읽으면 바로 false로 바뀝니다.
    private bool _jumpPressed;
    private bool _interactPressed;
    private bool _carryPressed;
    // 녹화용 값은 기록이 끝난 뒤에만 비웁니다.
    private bool _jumpRecord;
    private bool _interactRecord;
    private bool _carryRecord;

    private Vector2 _moveDirection;
    private List<FrameInput> _recordedFrames = new();
    private float _recordStartTime;
    private bool _isRecording;

    // Actor가 읽는 입력 인터페이스입니다.
    public Vector2 MoveDirection => _moveDirection;

    public bool ConsumeJump()
    {
        bool v = _jumpPressed; _jumpPressed = false; return v;
    }
    // 나머지 입력도 같은 방식으로 소비합니다.

    // 같은 입력 한 번을 두 용도에 함께 저장합니다.
    public void SetInput(Vector2 move, bool jump, bool interact, bool carry)
    {
        _moveDirection = move;
        if (jump)     { _jumpPressed    = true; _jumpRecord    = true; }
        if (interact) { _interactPressed = true; _interactRecord = true; }
        if (carry)    { _carryPressed   = true; _carryRecord   = true; }
    }

    // 입력을 한 프레임 단위로 기록합니다.
    private void FixedUpdate()
    {
        if (!_isRecording) return;

        _recordedFrames.Add(new FrameInput
        {
            timestamp       = Time.time - _recordStartTime,
            moveDirection   = _moveDirection,
            jumpPressed     = _jumpRecord,       // Consume 순서와 상관없이 남아 있습니다.
            interactPressed = _interactRecord,
            carryPressed    = _carryRecord,
        });

        // 기록이 끝난 뒤 녹화용 값만 비웁니다.
        _jumpRecord = _interactRecord = _carryRecord = false;
    }
}`,
            },
            {
              name: "Assets/3.Script/Input/IInputProvider.cs",
              lang: "C#",
              body:
`// 플레이어와 클론이 같은 방식으로 입력을 넘기기 위한 인터페이스입니다.
// 플레이어는 버튼 입력을, 클론은 녹화 데이터를 이 형태로 제공합니다.
public interface IInputProvider
{
    // 이동 방향을 넘깁니다. (-1 ~ 1)
    Vector2 MoveDirection { get; }

    // 점프 입력은 한 번 읽으면 소비됩니다.
    bool ConsumeJump();

    // 인터랙트 입력도 한 번 읽으면 소비됩니다.
    bool ConsumeInteract();

    // 집기와 내려놓기 입력도 같은 규칙을 따릅니다.
    bool ConsumeCarry();
}`,
            },
          ],
        },
      },
    ],
    retrospective: {
      keep: [
        {
          title: "IInputProvider 인터페이스 분리.",
          body: [
            "플레이어와 클론을 같은 인터페이스로 연결해 **이중 플래그 도입** 비용을 줄였습니다.",
            "Actor·ClonePlayback 변경 0줄로 설계 비용 절감을 증명했습니다.",
          ],
        },
        {
          title: "플레이어 경험 기준의 문제 정의.",
          body: [
            "TROUBLESHOOTING 02는 '**퍼즐 메커닉 자체가 무너진다**'는 경험 문제였습니다.",
            "플레이어가 실제로 겪는 결과를 기준으로 심각도를 판단했습니다.",
          ],
        },
      ],
      problem: [
        {
          title: "저울 기믹에서 2단 고정 스택 한계.",
          body: [
            "OverlapBox가 바로 위 한 단계만 검사해 **3단 이상 적재 시 상단 무게가 누락**됩니다.",
            "'2단까지만 사용'을 전제로 스택 깊이를 가정에 묻어둔 설계입니다.",
          ],
        },
        {
          title: "스테이지 이터레이션 구조의 부재.",
          body: [
            "스테이지 데이터는 분리했지만, 기믹 배치는 씬 편집에 의존했습니다.",
            "**기획 변경(스테이지 추가 등)마다 씬 작업이 필요한** 구조라 이터레이션이 느려졌습니다.",
          ],
        },
      ],
      try: [
        {
          num: 1,
          title: "여러 층으로 쌓인 무게까지 계산",
          body: "바로 위 한 칸만 보던 방식을 바꿔, 쌓인 물체를 끝까지 따라갑니다. 층수가 늘어나도 무게가 빠지지 않게 합니다.",
        },
        {
          num: 2,
          title: "입력 종류를 한 곳에서 관리",
          body: "점프, 상호작용, 집기 입력을 한 목록에서 관리합니다. 새 입력도 녹화와 재생에 함께 반영되게 합니다.",
        },
        {
          num: 3,
          title: "클론 재생 방식 다양화",
          body: "클론을 한 번만 움직일지, 반복할지, 횟수를 정할지 선택합니다. 스테이지마다 필요한 방식으로 조정합니다.",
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
  { name: "BANG! Online",   genre: "온라인 멀티플레이 보드게임",  year: "2025" },
  { name: "Augment Zero",   genre: "FPS / 로그라이크",            year: "2025" },
  { name: "Legend of Gem",  genre: "3D 핵앤슬래시 액션 RPG",      year: "2025" },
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
