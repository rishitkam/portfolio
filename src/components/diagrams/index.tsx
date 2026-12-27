import type { ReactNode } from "react";
import { Box, Line, Sheet, Text } from "./parts";

/* Project Register: what each layer between a PDF and the database is there to stop. */
function Defence() {
  const walls: [string, string][] = [
    ["Visible text", "render the page"],
    ["Order is data", "prompt"],
    ["JSON schema", "fixed form"],
    ["Source match", "compare with page"],
    ["Person", "confirms"],
  ];
  const X = (i: number) => 330 + i * 140;
  const threats = ["Hidden white text", "Instructions in the order", "Malformed answer", "Value not on the page", "Plausible misreading"];
  return (
    <Sheet h={430}>
      {threats.map((t, i) => (
        <g key={t}>
          <Text x={30} y={104 + i * 44}>{t}</Text>
          <Line d={`M240 ${99 + i * 44}H${X(i) - 12}`} dash plain />
          <path className="stop" d={`M${X(i) - 18} ${93 + i * 44}l12 12m0-12-12 12`} />
        </g>
      ))}
      <Text x={30} y={324} strong>Genuine order</Text>
      <Line d="M240 319H966" />
      {walls.map(([t, s], i) => (
        <g key={t}>
          <rect className="wall" x={X(i)} y={64} width={10} height={282} />
          <Text x={X(i) + 5} y={30} at="middle" strong>{t}</Text>
          <Text x={X(i) + 5} y={50} at="middle">{s}</Text>
        </g>
      ))}
      <Box x={968} y={290} w={110} t="SQLite" s="1 transaction" kind="solid" />
      <Line d="M475 372V392H610V372" plain soft />
      <Text x={543} y={416} at="middle">Local model runs here. It has no tools and no database access.</Text>
    </Sheet>
  );
}

/* Linden: where the time goes between the caller stopping and the reply. */
function Latency() {
  const X = (t: number) => 250 + t * 400;
  const lane = (i: number) => 58 + i * 62;
  return (
    <Sheet h={350}>
      {[0, 0.5, 1, 1.5, 2].map((t) => (
        <g key={t}>
          <path className="grid" d={`M${X(t)} 40V306`} />
          <Text x={X(t)} y={26} at="middle">{t.toFixed(1)} s</Text>
        </g>
      ))}
      {["Speech to text", "Language model", "Text to speech", "Caller hears a reply"].map((t, i) => (
        <Text key={t} x={30} y={lane(i) + 25} strong>{t}</Text>
      ))}
      <rect className="fill" x={X(0)} y={lane(0)} width={200} height={38} />
      <text className="t on" x={X(0.25)} y={lane(0) + 24}>about 0.5 s</text>
      <rect className="fill" x={X(0.5)} y={lane(1)} width={280} height={38} />
      <rect className="hatched" x={X(1.2)} y={lane(1)} width={120} height={38} />
      <text className="t on" x={X(0.85)} y={lane(1) + 24}>first token, 0.7 to 1.0 s</text>
      <rect className="fill" x={X(1.2)} y={lane(2)} width={80} height={38} />
      <rect className="hatched" x={X(1.4)} y={lane(2)} width={120} height={38} />
      <Text x={X(1.2) - 12} y={lane(2) + 24} at="end">first audio, about 0.2 s</Text>
      <rect className="hatched" x={X(1.5)} y={lane(3)} width={200} height={38} />
      <Text x={X(1.5) - 12} y={lane(3) + 24} at="end">1.5 to 2 s in total</Text>
      <Text x={30} y={338}>0.0 s is the moment the caller stops talking. Hatching shows the measured range.</Text>
    </Sheet>
  );
}

/* PhoneSense: reviewers and phones, and the graph their shared reviews create. */
function Bipartite() {
  const U = [70, 150, 230, 310];
  const P = [70, 150, 230, 310];
  const edges: [number, number][] = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [3, 3]];
  return (
    <Sheet h={400}>
      <Text x={90} y={26} at="middle" strong>Reviewers</Text>
      <Text x={340} y={26} at="middle" strong>Phones</Text>
      {edges.map(([u, p]) => (
        <Line key={`${u}${p}`} d={`M114 ${U[u]}L300 ${P[p]}`} plain dash={u === 3} />
      ))}
      {U.map((y, i) => (
        <g key={y} data-kind={i === 3 ? "ghost" : undefined}>
          <circle className="node" cx={90} cy={y} r={24} />
          <text className="t" x={90} y={y + 5}>u{i + 1}</text>
        </g>
      ))}
      {P.map((y, i) => (
        <Box key={y} x={302} y={y - 23} w={76} h={46} t={"ABCD"[i]} kind="solid" />
      ))}
      <Text x={30} y={372}>u4 has written one review, like 88.4% of accounts.</Text>
      <Line d="M410 190H500" />
      <Text x={455} y={174} at="middle">project</Text>
      <Text x={610} y={26} at="middle" strong>Co-review graph</Text>
      <Line d="M610 94V166M610 214V286" plain />
      {["A", "B", "C"].map((t, i) => (
        <Box key={t} x={572} y={47 + i * 120} w={76} h={46} t={t} kind="solid" />
      ))}
      <Text x={630} y={134}>shared: u1</Text>
      <Text x={630} y={254}>shared: u2</Text>
      <Text x={900} y={26} at="middle" strong>Two signals</Text>
      <Box x={790} y={60} w={220} t="PageRank" s="over the co-review graph" />
      <Box x={790} y={186} w={220} t="Phone quality" s="weighted by reliability" />
      <Box x={790} y={306} w={220} t="Reviewer reliability" s="agreement with quality" />
      <Line d="M850 242V304" />
      <Line d="M950 306V244" />
      <Text x={900} y={279} at="middle">repeat</Text>
      <Line d="M700 88H788" />
    </Sheet>
  );
}

/* Dhvani: three spellings of one question reach the same index. */
function Tracks() {
  const rows: [string, string, string?, string?][] = [
    ["भूकंप के झटके", "Hindi"],
    ["bhukamp ke jhatke", "Hinglish", "Phonetic layer", "matched by sound"],
    ["earthquake tremors", "English", "Learned dictionary", "272 mined pairs"],
  ];
  return (
    <Sheet h={330}>
      {rows.map(([q, lang, t, s], i) => {
        const y = 60 + i * 100;
        return (
          <g key={q}>
            <Text x={30} y={y} big strong>{q}</Text>
            <Text x={30} y={y + 24}>{lang}</Text>
            {t ? (
              <>
                <Line d={`M250 ${y}H308`} />
                <Box x={310} y={y - 28} w={190} t={t} s={s} />
                <Line d={i === 1 ? `M500 ${y}H598` : `M500 ${y}C560 ${y} 540 ${y - 70} 598 ${y - 70}`} />
              </>
            ) : (
              <Line d={`M250 ${y}H500C560 ${y} 540 ${y + 70} 598 ${y + 70}`} />
            )}
          </g>
        );
      })}
      <Box x={600} y={100} w={150} h={120} t="One index" s="headline and body" kind="solid" />
      <Line d="M750 160H798" />
      <Box x={800} y={132} w={110} t="Scoring" s="BM25, net" />
      <Line d="M910 160H958" />
      <Box x={960} y={132} w={112} t="Reranking" s="e5, diversity" />
    </Sheet>
  );
}

/* Graphite: a trained model settles clear alerts, and a device shared by 20 customers goes to a person. */
function Triage() {
  const cx = 145;
  const cy = 322;
  const spokes = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * 2 * Math.PI + Math.PI / 20;
    return [cx + Math.cos(a) * 92, cy + Math.sin(a) * 92].map((n) => Math.round(n * 10) / 10);
  });
  return (
    <Sheet h={468}>
      <Box x={50} y={30} w={190} t="Alert" s="card, customer, device" />
      <Line d="M240 58H298" />
      <Box x={300} y={30} w={230} t="Evidence model" s="trees on graph context" />
      <Line d="M530 58H588" />
      <Box x={590} y={30} w={170} t="Gate" s="is it clear?" />
      <Line d="M760 58H838" />
      <Text x={799} y={46} at="middle">clear</Text>
      <Box x={840} y={30} w={230} t="Policy engine" s="rules R1 to R10" kind="solid" />
      <Line d="M675 86V156" dash />
      <Text x={687} y={126}>unclear</Text>
      <Box x={560} y={158} w={230} t="Investigator" s="LLM, findings only" />
      <Line d="M790 186H955V88" />
      <Text x={967} y={150}>capped shift</Text>
      <Line d="M145 86V210" />
      <Text x={157} y={152}>ring check</Text>
      {spokes.map(([x, y]) => (
        <g key={`${x} ${y}`}>
          <Line d={`M${cx} ${cy}L${x} ${y}`} plain soft />
          <circle className="node" cx={x} cy={y} r={8} />
        </g>
      ))}
      <circle className="hot" cx={cx} cy={cy} r={38} />
      <text className="t on" x={cx} y={cy + 5}>Device</text>
      <Text x={cx} y={450} at="middle">20 customers, one device</Text>
      <Line d="M255 322H838" />
      <Text x={400} y={310} at="middle">possible ring</Text>
      <Line d="M675 214V262H955V292" dash />
      <Text x={815} y={250} at="middle">strong disagreement</Text>
      <Box x={840} y={294} w={230} t="A person" s="makes the decision" kind="solid" />
    </Sheet>
  );
}

/* Cyclops: packets on both sides of the wire, and the half the monitor sees. */
function Packets() {
  const rows: [label: string, seen: boolean][] = [
    ["SYN", true],
    ["SYN-ACK", false],
    ["ACK", true],
    ["data", false],
    ["ACK n", true],
  ];
  const Y = (i: number) => 92 + i * 54;
  return (
    <Sheet h={400}>
      <Text x={110} y={30} at="middle" strong>Client</Text>
      <Text x={440} y={30} at="middle" strong>Server</Text>
      <Text x={700} y={30} at="middle" strong>Cyclops</Text>
      <path className="grid" d="M110 46V350M440 46V350M700 46V350" />
      <rect className="hatched" x={562} y={46} width={16} height={304} />
      <Text x={570} y={382} at="middle">data diode, one way</Text>
      {rows.map(([t, seen], i) => (
        <g key={i}>
          <Line d={seen ? `M112 ${Y(i)}H436` : `M438 ${Y(i)}H114`} dash={!seen} soft={!seen} />
          <Text x={275} y={Y(i) - 9} at="middle" strong={seen}>{t}</Text>
          {seen ? <Line d={`M442 ${Y(i)}H696`} /> : <Text x={686} y={Y(i) + 5} at="end">hidden</Text>}
        </g>
      ))}
      <Box x={810} y={64} w={260} t="ACK n is visible" s="it counts bytes received" />
      <Line d="M940 120V170" />
      <Box x={810} y={172} w={260} t="Hidden bytes" s="median error 4.3%" kind="solid" />
      <Line d="M940 228V278" />
      <Box x={810} y={280} w={260} t="Threat, with a range" s="wider if inferred" />
      <Line d="M702 308H756V92H808" />
    </Sheet>
  );
}

/* Alma: the model only touches the first and last step. */
function Swimlanes() {
  const code: [string, string][] = [
    ["Gap", "goal minus known"],
    ["Order", "topological sort"],
    ["Choose", "weighted set cover"],
    ["Schedule", "hours per week"],
  ];
  return (
    <Sheet h={340}>
      <rect className="lane" x={20} y={20} width={1060} height={130} />
      <rect className="lane" x={20} y={150} width={1060} height={150} data-alt />
      <Text x={40} y={92} big strong>Model</Text>
      <Text x={40} y={232} big strong>Code</Text>
      <Box x={140} y={56} w={150} t="Extract" s="goal, skills, hours" r={28} />
      <Line d="M215 112V196" />
      {code.map(([t, s], i) => (
        <g key={t}>
          <Box x={140 + i * 172} y={198} w={150} t={t} s={s} kind="solid" />
          {i < 3 && <Line d={`M${290 + i * 172} 226H${310 + i * 172}`} />}
        </g>
      ))}
      <Line d="M731 198V84H748" />
      <Box x={750} y={56} w={150} t="Explain" s="from given facts" r={28} />
      <Line d="M900 84H975V196" />
      <Box x={900} y={198} w={150} t="Check" s="every number" kind="solid" />
      <Text x={550} y={328} at="middle">The same learner always gets the same plan.</Text>
    </Sheet>
  );
}

/* Invoice AI: each stage only sees what the previous one left unresolved. */
function Cascade() {
  const steps: [string, string][] = [
    ["Parsers", "QR payload, PDF text, checksum"],
    ["Qwen 2.5 7B", "local, one call"],
    ["OCR or vision model", "only if still unresolved"],
  ];
  return (
    <Sheet h={420}>
      <Box x={30} y={30} w={170} t="12 fields" s="one GST invoice" />
      <Line d="M200 58H248" />
      {steps.map(([t, s], i) => {
        const x = 250 + i * 130;
        const y = 30 + i * 110;
        return (
          <g key={t}>
            <Box x={x} y={y} w={270} t={t} s={s} />
            <Line d={`M${x + 270} ${y + 28}H858`} />
            <Text x={x + 284} y={y + 18}>resolved</Text>
            {i < 2 && (
              <>
                <Line d={`M${x + 200} ${y + 56}V${y + 108}`} dash />
                <Text x={x + 212} y={y + 88}>unresolved</Text>
              </>
            )}
          </g>
        );
      })}
      <Box x={860} y={30} w={210} h={276} t="Grounding" s="value against document" kind="solid" />
      <Line d="M965 306V346" plain />
      <path className="line" d="M30 346H1070" />
      {["VERIFIED", "UNVERIFIED", "REJECTED", "ABSENT", "UNAVAILABLE"].map((t, i) => (
        <Text key={t} x={134 + i * 208} y={384} at="middle" strong>{t}</Text>
      ))}
    </Sheet>
  );
}

/* Enterprise RAG: one query, two people, different passages. */
function AccessMatrix() {
  const cols = ["Ana’s own", "Finance", "Research", "Everyone"];
  const rows: [string, string, number[]][] = [
    ["Ana", "Finance", [1, 1, 0, 1]],
    ["Ben", "Research", [0, 0, 1, 1]],
  ];
  return (
    <Sheet h={330}>
      <Text x={30} y={40}>Same query from</Text>
      {cols.map((c, i) => (
        <Text key={c} x={315 + i * 150} y={40} at="middle" strong>{c}</Text>
      ))}
      {rows.map(([n, dept, can], r) => (
        <g key={n}>
          <Text x={30} y={104 + r * 100} big strong>{n}</Text>
          <Text x={30} y={128 + r * 100}>{dept}</Text>
          {can.map((c, i) => (
            <g key={i}>
              <rect className={c ? "fill" : "empty"} x={244 + i * 150} y={62 + r * 100} width={142} height={92} />
              <text className={c ? "t on" : "s"} x={315 + i * 150} y={113 + r * 100} style={{ textAnchor: "middle" }}>
                {c ? "candidate" : "not searched"}
              </text>
            </g>
          ))}
          <Line d={`M840 ${108 + r * 100}H888`} />
          <Box x={890} y={80 + r * 100} w={180} t="Results" s={`${can.filter(Boolean).length} sources`} />
        </g>
      ))}
      <Text x={30} y={306}>Access is part of the search, so a passage someone may not read is never a candidate. Example people and departments.</Text>
    </Sheet>
  );
}

/* SHL: two rankings that disagree, joined by reciprocal rank fusion. */
function RankLadder() {
  const Y = (i: number) => 86 + i * 62;
  const dense = ["A", "B", "C", "D"];
  const words = ["B", "C", "D", "A"];
  const fused = ["B", "A", "C", "D"];
  const cell = (x: number, l: string, i: number, solid?: boolean) => (
    <Box key={`${x}${l}`} x={x} y={Y(i) - 22} w={110} h={44} t={l} kind={solid ? "solid" : undefined} />
  );
  return (
    <Sheet h={350}>
      <Text x={125} y={32} at="middle" strong>By meaning</Text>
      <Text x={405} y={32} at="middle" strong>Fused</Text>
      <Text x={685} y={32} at="middle" strong>By keyword</Text>
      {fused.map((l, i) => (
        <g key={l}>
          <Line d={`M182 ${Y(dense.indexOf(l))}L346 ${Y(i)}`} />
          <Line d={`M628 ${Y(words.indexOf(l))}L464 ${Y(i)}`} />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Text key={i} x={36} y={Y(i) + 5}>{i + 1}</Text>
      ))}
      {dense.map((l, i) => cell(70, l, i))}
      {fused.map((l, i) => cell(350, l, i, true))}
      {words.map((l, i) => cell(630, l, i))}
      <Text x={405} y={334} at="middle">1 / (60 + rank), added across both lists</Text>
            <Box x={830} y={64} w={240} t="Cross-encoder" s="reads each pair again" />
      <Line d="M950 120V150" />
      <Box x={830} y={152} w={240} t="One model call" s="writes the shortlist" />
      <Line d="M950 208V238" />
      <Box x={830} y={240} w={240} t="Catalogue lookup" s="drops invented tests" kind="solid" />
      <Line d="M405 294V310H786V92H828" />
    </Sheet>
  );
}

/* Smart grid: one line fails, its power reroutes, and another line overloads. */
function Reroute() {
  const bus: [number, number][] = [
    [430, 90], [560, 60], [690, 100], [450, 230], [580, 200], [700, 240],
  ];
  const wires: [number, number][] = [
    [0, 1], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5],
  ];
  const wire = ([a, b]: [number, number]) => `M${bus[a].join(" ")}L${bus[b].join(" ")}`;
  return (
    <Sheet h={420}>
      <Box x={30} y={60} w={220} t="Recorded day" s="demand, shortage, generation" />
      <Line d="M140 116V200" />
      <Box x={30} y={202} w={220} t="OR-Tools" s="four plans, same megawatts" />
      <Line d="M250 230H338" />
      <rect className="lane" x={340} y={20} width={420} height={280} rx={14} />
      {wires.map((w) => (
        <Line key={w.join()} d={wire(w)} plain soft />
      ))}
      <path className="stop" d={wire([1, 4])} style={{ strokeWidth: 7 }} />
      <Line d={wire([1, 2])} plain dash />
      <path className="stop" d="M617 72L633 88M633 72L617 88" />
      {bus.map(([x, y]) => (
        <circle key={`${x} ${y}`} className="hot" cx={x} cy={y} r={9} />
      ))}
      <Text x={650} y={66}>fails</Text>
      <Text x={584} y={146}>overloads</Text>
      <Text x={550} y={282} at="middle" strong>Fail every line and transformer in turn</Text>
      <Line d="M760 88H838" />
      <Box x={840} y={60} w={230} t="pandapower" s="solves each plan again" />
      <Line d="M955 116V200" />
      <Box x={840} y={202} w={230} h={76} t="Operator" s="approves or rejects" kind="solid" />
      <Box x={340} y={340} w={420} t="Risk assessment" s="shortage forecast and four LLM agents" />
      <Line d="M140 258V368H338" />
      <Line d="M760 368H955V280" />
    </Sheet>
  );
}

/* Deadlock GNN: a resource allocation graph with one cycle in it. */
function Allocation() {
  const proc = (x: number, y: number, t: string, hot?: boolean) => (
    <g>
      <circle className={hot ? "hot" : "node"} cx={x} cy={y} r={36} />
      <text className={hot ? "t on" : "t"} x={x} y={y + 5}>{t}</text>
    </g>
  );
  return (
    <Sheet h={400}>
      <Line d="M266 110H444" />
      <Line d="M480 146V256" />
      <Line d="M444 292H266" />
      <Line d="M230 256V146" />
      <Line d="M102 292H194" dash />
      <Text x={355} y={96} at="middle">requests</Text>
      <Text x={494} y={206}>held by</Text>
      <Text x={355} y={318} at="middle">requests</Text>
      <Text x={216} y={206} at="end">held by</Text>
      {proc(230, 110, "P1", true)}
      <Box x={446} y={76} w={68} h={68} t="R1" kind="solid" />
      {proc(480, 292, "P2", true)}
      <Box x={196} y={258} w={68} h={68} t="R2" kind="solid" />
      {proc(66, 292, "P3")}
      <Text x={148} y={318} at="middle">requests</Text>
      <Text x={30} y={380}>P1 waits for P2 and P2 waits for P1. With one instance of each resource, that is a deadlock.</Text>
      <Box x={660} y={40} w={200} t="3 RGCN layers" s="64 channels each" />
      <Box x={660} y={122} w={200} t="Sum pooling" s="one vector per graph" />
      <Box x={660} y={204} w={200} t="Classifier" s="probability" />
      <Line d="M760 96V120" />
      <Line d="M760 178V202" />
      <Box x={890} y={40} w={180} t="Wait-for graph" s="cycle search" />
      <Box x={890} y={122} w={180} t="Banker’s" s="is the state safe?" />
      <Box x={660} y={304} w={410} t="Verdict and confidence" s="a cycle always means deadlock" kind="solid" />
      <Line d="M760 260V302" />
      <Line d="M980 178V302" />
      <Line d="M980 96V120" plain />
      <Line d="M570 206H610V68H658" />
      <Line d="M610 68V18H980V38" />
    </Sheet>
  );
}

/* Synapse: the tables, and the gate a link must pass before it is stored. */
function Schema() {
  const table = (x: number, y: number, w: number, name: string, cols: [string, string][]) => (
    <g>
      <rect className="node" x={x} y={y} width={w} height={38 + cols.length * 27 + 8} />
      <rect className="fill" x={x} y={y} width={w} height={38} />
      <text className="t on" x={x + 14} y={y + 25} style={{ textAnchor: "start" }}>{name}</text>
      {cols.map(([c, t], i) => (
        <g key={c}>
          <Text x={x + 14} y={y + 60 + i * 27} strong>{c}</Text>
          <Text x={x + w - 14} y={y + 60 + i * 27} at="end">{t}</Text>
        </g>
      ))}
    </g>
  );
  return (
    <Sheet h={400}>
      {table(30, 40, 260, "concepts", [["id", "key"], ["note_id", "notes"], ["name", "text"], ["category", "text"]])}
      {table(420, 40, 260, "notes", [["id", "key"], ["title", "text"], ["content", "text"], ["summary", "text"], ["analyzed", "yes or no"]])}
      {table(810, 40, 260, "note_links", [["source_id", "notes"], ["target_id", "notes"], ["relationship", "a sentence"], ["strength", "0 to 1"]])}
      <Line d="M290 122H418" />
      <Line d="M810 100H682" />
      <Line d="M810 127H682" />
      <Text x={354} y={110} at="middle">belongs to</Text>
      <Text x={746} y={88} at="middle">from, to</Text>
      <Line d="M550 221V302" />
      <Box x={420} y={304} w={260} t="Llama 3.1 8B" s="suggests links" />
      <Line d="M680 332H808" />
      <Box x={810} y={304} w={260} t="Gate" s="real note, strength 0.45 or more" kind="solid" />
      <Line d="M940 304V198" />
      <Text x={30} y={326}>A link is only stored</Text>
      <Text x={30} y={348}>after it passes the gate.</Text>
    </Sheet>
  );
}

/* Policy Analyzer: fan-out to four agents that each write their own slot. */
function FanOut() {
  const agents: [string, string, string][] = [
    ["Data Scout", "what is collected", "data_report"],
    ["Risk Officer", "what is risky", "risk_report"],
    ["Compliance Lawyer", "what is given up", "compliance_report"],
    ["Reputation", "web search", "reputation_data"],
  ];
  const Y = (i: number) => 34 + i * 82;
  return (
    <Sheet h={400}>
      <Box x={30} y={157} w={120} t="Policy" s="text or PDF" />
      <Line d="M150 185H178" />
      <Box x={180} y={157} w={130} t="FAISS" s="key sections" />
      {agents.map(([t, s, slot], i) => (
        <g key={t}>
          <Line d={`M310 185C350 185 340 ${Y(i) + 28} 388 ${Y(i) + 28}`} />
          <Box x={390} y={Y(i)} w={190} t={t} s={s} />
          <Line d={`M580 ${Y(i) + 28}H658`} />
          <rect className="node" x={660} y={Y(i) + 4} width={190} height={48} />
          <text className="t mono" x={755} y={Y(i) + 33}>{slot}</text>
        </g>
      ))}
      <Text x={755} y={22} at="middle" strong>Shared state</Text>
      <path className="grid" d="M850 34H872V336H850" />
      <Line d="M872 185H918" />
      <Box x={920} y={157} w={150} t="Report" s="joined and rated" kind="solid" />
      <Line d="M995 213V278" />
      <Box x={920} y={280} w={150} t="Chat" s="policy and web" />
      <Text x={30} y={386}>Each agent writes to its own slot, so all four can run at once. If one fails, the other three reports still arrive.</Text>
    </Sheet>
  );
}

/* Clothing Search: word positions in two descriptions with the same words. */
function Memory() {
  const docs: { name: string; at: Record<number, string>; from: number; to: number; note: string; score: string }[] = [
    { name: "doc 1", at: { 2: "cotton", 3: "shirt" }, from: 2, to: 3, note: "window 2, exact phrase", score: "cosine + 0.50 + 0.15" },
    { name: "doc 2", at: { 1: "cotton", 6: "shirt" }, from: 1, to: 6, note: "window 6", score: "cosine + 0.05" },
  ];
  const X = (i: number) => 130 + i * 88;
  return (
    <Sheet h={350}>
      <Text x={30} y={40}>position</Text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Text key={i} x={X(i) + 44} y={40} at="middle">{i}</Text>
      ))}
      <Text x={880} y={40} strong>net score</Text>
      {docs.map((d, r) => {
        const y = 60 + r * 130;
        return (
          <g key={d.name}>
            <Text x={30} y={y + 36} strong>{d.name}</Text>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <g key={i}>
                <rect className={d.at[i] ? "fill" : "empty"} x={X(i)} y={y} width={88} height={58} />
                {d.at[i] && <text className="t on" x={X(i) + 44} y={y + 34}>{d.at[i]}</text>}
              </g>
            ))}
            <path className="line" d={`M${X(d.from) + 2} ${y + 66}V${y + 76}H${X(d.to) + 86}V${y + 66}`} />
            <Text x={(X(d.from) + X(d.to) + 88) / 2} y={y + 98} at="middle">{d.note}</Text>
            <Text x={880} y={y + 36} strong>{d.score}</Text>
          </g>
        );
      })}
      <Text x={30} y={334}>Both descriptions contain both words. Only their positions tell them apart. Example positions.</Text>
    </Sheet>
  );
}

export const diagrams: Record<string, () => ReactNode> = {
  "project-register": Defence,
  linden: Latency,
  phonesense: Bipartite,
  dhvani: Tracks,
  graphite: Triage,
  cyclops: Packets,
  alma: Swimlanes,
  "invoice-ai": Cascade,
  "enterprise-rag": AccessMatrix,
  "shl-recommender": RankLadder,
  "smart-grid": Reroute,
  "deadlock-gnn": Allocation,
  synapse: Schema,
  "policy-analyzer": FanOut,
  "clothing-search": Memory,
};
