

import { v4 as uuidv4 } from 'uuid';
import * as T from './types';

export const TEST_SECTIONS: T.TestSection[] = [
    {
        id: 'lesen1',
        title: 'Lesen Teil 1',
        description: 'Match people to short article summaries.',
        promptPlaceholder: 'E.g., "Arbeitssuche", "Weiterbildung"'
    },
    {
        id: 'lesen2',
        title: 'Lesen Teil 2',
        description: 'Read texts and answer R/F and MC questions.',
        promptPlaceholder: 'E.g., "Sicherheitsregeln", "Urlaubsplan"'
    },
    {
        id: 'lesen3',
        title: 'Lesen Teil 3',
        description: 'Match questions to tips in a forum.',
        promptPlaceholder: 'E.g., "Fragen von Azubis", "Probleme im Büro"'
    },
    {
        id: 'lesen4',
        title: 'Lesen Teil 4',
        description: 'Read a protocol and answer MC questions.',
        promptPlaceholder: 'E.g., "Team-Meeting", "Projekt-Update"'
    },
    {
        id: 'lesen_schreiben1',
        title: 'Lesen & Schreiben Teil 1',
        description: 'Read an email and answer MC questions.',
        promptPlaceholder: 'E.g., "Kundenbeschwerde", "Interne Anweisung"'
    },
    {
        id: 'horen1',
        title: 'Hören Teil 1',
        description: 'Listen to conversations, answer R/F & MC Qs.',
        promptPlaceholder: 'E.g., "Aufgabenverteilung", "Arbeitsplanung"'
    },
    {
        id: 'horen2',
        title: 'Hören Teil 2',
        description: 'Listen to talks and match to statements.',
        promptPlaceholder: 'E.g., "Kollegengespräche", "Problemlösungen"'
    },
    {
        id: 'horen3',
        title: 'Hören Teil 3',
        description: 'Listen to a presentation, answer MC questions.',
        promptPlaceholder: 'E.g., "Neues Produkt", "Sicherheitskonzept"'
    },
    {
        id: 'horen4',
        title: 'Hören Teil 4',
        description: 'Listen to phone messages, answer MC questions.',
        promptPlaceholder: 'E.g., "Kundenanrufe", "Terminänderungen"'
    },
    {
        id: 'horen_schreiben1',
        title: 'Hören & Schreiben Teil 1',
        description: 'Listen to a phone message and take notes.',
        promptPlaceholder: 'E.g., "Anruf für einen Kollegen", "Wichtige Nachricht"'
    },
    {
        id: 'sprachbausteine1',
        title: 'Sprachbausteine Teil 1',
        description: 'Fill gaps in an email from a word list.',
        promptPlaceholder: 'E.g., "Bewerbungs-Nachfrage", "Formelle Anfrage"'
    },
    {
        id: 'sprachbausteine2',
        title: 'Sprachbausteine Teil 2',
        description: 'Fill gaps in a letter with MC options.',
        promptPlaceholder: 'E.g., "Auftragserteilung", "Angebot annehmen"'
    },
    {
        id: 'schreiben',
        title: 'Schreiben',
        description: 'Generate two forum post topics (A and B).',
        promptPlaceholder: 'E.g., "Homeoffice", "Team-Events"'
    },
];


export function getSectionTemplate(sectionId: string): any {
    switch (sectionId) {
        case 'lesen1':
            return {
                people: [{ id: 1, description: "" }],
                articles: [{ id: 'a', title: "", summary: "" }],
                solutions: { "1": "a" },
                explanations: { "1": "" }
            } as T.GeneratedLesen1;
        case 'lesen2':
             return {
                mainTitle: "",
                text1: { title: "Text 1", content: "", questions: [{ id: 6, question: "", type: 'richtig_falsch', solution: 'richtig', explanation: "" }] },
                text2: { title: "Text 2", content: "", questions: [{ id: 8, question: "", type: 'richtig_falsch', solution: 'richtig', explanation: "" }] },
            } as T.GeneratedLesen2;
        case 'lesen3':
            return {
                title: "",
                questions: [{id: 10, question: ""}],
                texts: [{id: 'a', text: ""}],
                solutions: {"10": "a"},
                explanations: { "10": "" }
            } as T.GeneratedLesen3;
        case 'lesen4':
            return {
                protocolTitle: "",
                protocolContent: "",
                questions: [{ id: 14, question: "", type: 'multiple_choice', options: [{id:'a', text: ''}], solution: 'a', explanation: ""}]
            } as T.GeneratedLesen4;
        case 'lesen_schreiben1':
            return {
                emailTo: "", emailFrom: "", emailSubject: "", emailBody: "", forwardingMessage: "",
                questions: [{ id: 19, question: "", type: 'multiple_choice', options: [{id:'a', text: ''}], solution: 'a', explanation: ""}]
            } as T.GeneratedLesenSchreiben1;
        case 'horen1':
            return {
                conversations: [{
                    id: 1, title: "", transcriptSource: { type: 'text', value: '' },
                    questions: [{ id: 22, question: "", type: 'richtig_falsch', solution: 'richtig', explanation: ""}]
                }]
            } as T.GeneratedHoren1;
        case 'horen2':
            return {
                title: "",
                transcripts: [{id: 28, transcriptSource: { type: 'text', value: '' }}],
                sentences: [{id: 'a', text: ""}],
                solutions: {"28": "a"},
                explanations: { "28": "" }
            } as T.GeneratedHoren2;
        case 'horen3':
            return {
                presentationTitle: "",
                transcriptSource: { type: 'text', value: '' },
                questions: [{ id: 32, question: "", type: 'multiple_choice', options: [{id:'a', text: ''}], solution: 'a', explanation: ""}]
            } as T.GeneratedHoren3;
        case 'horen4':
            return {
                messages: [{
                    id: 36, transcriptSource: { type: 'text', value: '' },
                    question: { id: 36, question: "", type: 'multiple_choice', options: [{id:'a', text: ''}], solution: 'a', explanation: "" }
                }]
            } as T.GeneratedHoren4;
        case 'horen_schreiben1':
            return {
                transcriptSource: { type: 'text', value: '' },
                grundFrage: { id: 41, question: "Grund für den Anruf", type: 'multiple_choice', options: [{id:'a', text: 'Angebot'}, {id:'b', text: 'Bestellung/Buchung'}, {id:'c', text: 'Beschwerde'}], solution: 'a', explanation: "" },
                notizenLoesung: { name: "", telefon: "", weitereInfos: "", zuErledigen: "" }
            } as T.GeneratedHorenSchreiben1;
        case 'sprachbausteine1':
            return {
                emailSubject: "",
                emailBodyWithGaps: "",
                words: [{id: 'a', word: ''}],
                solutions: {"46": "a"},
                explanations: { "46": "" }
            } as T.GeneratedSprachbausteine1;
        case 'sprachbausteine2':
            return {
                letterTitle: "",
                letterBodyWithGaps: "",
                gapOptions: { "52": [{id: 'a', text: ''}]},
                solutions: {"52": "a"},
                explanations: { "52": "" }
            } as T.GeneratedSprachbausteine2;
        case 'schreiben':
            return {
                themaA: { title: "", description: "" },
                themaB: { title: "", description: "" }
            } as T.GeneratedSchreiben;
        default:
            return {};
    }
}


// MOCK DATA FROM PDF
const uebungstest1_lesen1: T.GeneratedLesen1 = {
    people: [
        { id: 1, description: "Elena weiß nicht, wie es nach ihrer Ausbildung weitergeht." },
        { id: 2, description: "Joaquin überlegt, welche Weiterbildung er als Nächstes machen kann." },
        { id: 3, description: "Katrin interessiert sich für erfolgreiche Familienunternehmen." },
        { id: 4, description: "Monika fragt sich, ob sie zu hilfsbereit ist." },
        { id: 5, description: "Timo will eine eigene Firma gründen." }
    ],
    articles: [
        { id: 'a', title: "Vom „Geben und Nehmen“", summary: "Das neue Buch des amerikanischen Erfolgsautors Philip Vaughn wurde sehnsüchtig erwartet. Nun ist es da. „Vom Geben und Nehmen\" heißt es und erklärt uns, warum man beim Netzwerken nicht nur an sich selbst denken sollte, sondern auch das Geben, also anderen zu helfen, eine wichtige Rolle spielt." },
        { id: 'b', title: "Gleichberechtigung nicht einmal beim Urlaubsgeld", summary: "Sogar beim Urlaubsgeld, das viele Unternehmen ihren Mitarbeiterinnen und Mitarbeitern mittlerweile zur Sommerzeit zahlen, gibt es Unterschiede zwischen Frauen und Männern. Männer erhalten deutlich öfter Urlaubsgeld als Frauen. Warum?" },
        { id: 'c', title: "Beruflich erfolgreicher mit Weiterbildungen", summary: "Durch die schnell fortschreitende Digitalisierung fallen Berufe und ganze Branchen weg oder verändern sich stark. Wer hier nicht verlieren möchte, sollte berufliche Weiterbildungen nach der Ausbildung nutzen. Welche genau, erfahren Sie hier." },
        { id: 'd', title: "„Ich wollte allen zeigen, was ich kann“", summary: "Sie hat die Schule ohne Abschluss abgebrochen und gehört nun zu den erfolgreichsten Gründerinnen Europas. Lydia van Elten spricht mit uns über Lehrer, die nicht an sie geglaubt haben, über ihr junges Unternehmen und ihren Willen, nie aufzugeben." },
        { id: 'e', title: "Mahlzeit! 30 leckere Rezepte für die Mittagspause", summary: "Der Starkoch Vincent Hohmann hat sich etwas ganz Besonderes einfallen lassen. 30 Rezepte für ein Mittagessen, das einfach und schnell in zehn Minuten am Morgen vorbereitet werden kann. Die Zutaten dazu finden sich in jeder Küche. Lecker, günstig und - empfehlenswert." },
        { id: 'f', title: "So gelingt der Berufseinstieg", summary: "Direkt nach dem Studium oder der Ausbildung einen Job zu finden, der zu einem passt, ist gar nicht so einfach, wie viele denken. Der Karriereberater Jost Hout gibt Tipps, wie der Einstieg in die Berufswelt gelingt, und zeigt, welche Stolperfallen auf die Bewerberinnen und Bewerber warten." },
        { id: 'g', title: "Tattoos am Arbeitsplatz tabu?", summary: "Hier ein kleines Herz am Handgelenk, dort ein großes Bild auf dem Oberarm - viele Chefs sehen diese Körperverschönerungen nicht gerne. Aber darf der Arbeitgeber seinen Angestellten verbieten, sich tätowieren zu lassen?" },
        { id: 'h', title: "Hempelmann hat große Pläne", summary: "Der Familienbetrieb Hempelmann möchte seine Produkte zukünftig nicht nur in Deutschland, sondern weltweit verkaufen. Dafür braucht er starke Partner. Der Junior-Geschäftsführer Tom Arnold schreibt in einem Gastbeitrag über diese neue Herausforderung." }
    ],
    solutions: { "1": "f", "2": "c", "3": "h", "4": "a", "5": "d" },
    explanations: {
        "1": "Elena sucht nach dem Berufseinstieg nach der Ausbildung. Artikel (f) gibt Tipps zum 'Einstieg in die Berufswelt'.",
        "2": "Joaquin sucht eine Weiterbildung. Artikel (c) beschreibt, wie man mit 'Weiterbildungen' beruflich erfolgreich ist.",
        "3": "Katrin interessiert sich für Familienunternehmen. Artikel (h) beschreibt die Pläne des 'Familienbetriebs Hempelmann'.",
        "4": "Monika fragt sich, ob sie zu hilfsbereit ist. Artikel (a) handelt vom 'Geben und Nehmen' und anderen zu helfen.",
        "5": "Timo möchte eine Firma gründen. Artikel (d) ist ein Interview mit einer der 'erfolgreichsten Gründerinnen Europas'."
    }
};

const uebungstest1_lesen2: T.GeneratedLesen2 = {
    mainTitle: "Willkommensmappe für neue Mitarbeiterinnen und Mitarbeiter",
    text1: {
        title: "Text 1",
        content: "Gemeinschaftsveranstaltungen\nNeben zahlreichen Sozialleistungen bietet unser Unternehmen alljährlich zwei Gemeinschaftsveranstaltungen an. Immer am dritten Mittwoch im Mai findet unser eintägiger Betriebsausflug statt, der sowohl einen kulturellen als auch einen sportlichen Teil enthält und mit einem Essen abschließt. Den Organisationsausschuss bilden stets zwei langjährige und zwei neue Mitarbeiterinnen oder Mitarbeiter. Die Geschäftsleitung stellt ein festgelegtes Budget zur Verfügung, die Kosten für alkoholische Getränke trägt jeder Mitarbeiter selbst.\nNach einer Umfrage unter unseren Mitarbeiterinnen und Mitarbeitern entschieden wir uns aufgrund der Arbeitsdichte zum Jahresabschluss, der religiösen Vielfalt in unseren Teams und der hohen Termindichte in der Vorweihnachtszeit dazu, ein Sommerfest statt einer Weihnachtsfeier zu veranstalten. Dieses findet immer eine Woche vor den Betriebsferien statt. Feste Programmpunkte sind dabei ein gutes Essen, das Überreichen eines Preises an den Mitarbeiter mit der „Idee des Jahres\" und Tanz zu Live-Musik. Anders als beim Betriebsausflug können wichtige Geschäftspartner als geladene Gäste daran teilnehmen.",
        questions: [
            { id: 6, question: "Zu allen Gemeinschaftsveranstaltungen dürfen Gäste mitgebracht werden.", type: 'richtig_falsch', solution: 'falsch', explanation: "Falsch. Im Text steht: 'Anders als beim Betriebsausflug können wichtige Geschäftspartner als geladene Gäste daran teilnehmen.' Das bedeutet, dass Gäste nur zum Sommerfest, aber nicht zum Betriebsausflug mitgebracht werden dürfen." },
            { id: 7, question: "Der Arbeitgeber veranstaltet ein Sommerfest,", type: 'multiple_choice', options: [{ id: 'a', text: 'da man in den Betriebsferien gut feiern kann.' }, { id: 'b', text: 'das von ausgewählten Mitarbeitern organisiert wird.' }, { id: 'c', text: 'weil die meisten Mitarbeiter im Dezember viele Termine haben.' }], solution: 'c', explanation: "Richtig ist (c). Im Text steht, dass man sich 'aufgrund der Arbeitsdichte zum Jahresabschluss ... und der hohen Termindichte in der Vorweihnachtszeit' für ein Sommerfest entschieden hat." }
        ]
    },
    text2: {
        title: "Text 2",
        content: "Sicherheit im Labor beachten:\nLABORKLEIDUNG\nBeim Arbeiten im Labor muss eine angemessene Kleidung getragen werden, um einerseits sich selbst, andererseits auch bestimmte Materialien zu schützen. Dazu gehört zunächst ein weißer Schutzkittel aus Baumwolle, der immer geschlossen und sauber sein muss.\nDa ein Kittel nicht den ganzen Körper schützt, ist darauf zu achten, dass stets geschlossenes, festes Schuhwerk (keine hohen Absätze oder offene Sandalen) sowie lange Hosen zu tragen sind. Das feste, flache Schuhwerk dient nebenbei auch dem Zweck, in Notsituationen das Labor zügig verlassen zu können.\nAus hygienischen Gründen müssen auch die Haare durch eine Haube bedeckt sein. Lange Haare müssen zusätzlich zu einem Zopf zusammengebunden werden. Häufig kommt auch noch eine Schutzbrille zum Einsatz.\nBeim Hantieren mit empfindlichen oder gefährlichen Substanzen sind Handschuhe zu tragen, um die Hände vor Kontamination zu schützen. Das heißt jedoch nicht, dass die Handschuhe bei Arbeitsbeginn im Labor angezogen und erst wieder abends ausgezogen werden. Da die Handschuhe durch die Arbeit mit chemischen Substanzen verunreinigt sein könnten, sollten diese nach durchgeführter Arbeit stets abgelegt und nicht auch noch während anderer Tätigkeiten im Labor getragen werden. Auf keinen Fall darf das Labor mit Handschuhen verlassen werden.",
        questions: [
            { id: 8, question: "Beim Arbeiten im Labor darf man weder kurze Hosen tragen noch längere Haare offen lassen.", type: 'richtig_falsch', solution: 'richtig', explanation: "Richtig. Im Text steht, dass man 'lange Hosen' tragen muss und 'Lange Haare müssen zusätzlich zu einem Zopf zusammengebunden werden'." },
            { id: 9, question: "Im Labor müssen Handschuhe", type: 'multiple_choice', options: [{ id: 'a', text: 'bei allen Arbeiten getragen werden.' }, { id: 'b', text: 'gleich bei Arbeitsantritt angelegt werden.' }, { id: 'c', text: 'nach Arbeiten mit Chemikalien ausgezogen werden.' }], solution: 'c', explanation: "Richtig ist (c). Im Text steht, dass Handschuhe 'nach durchgeführter Arbeit stets abgelegt' werden sollten, weil sie verunreinigt sein könnten." }
        ]
    }
};

const uebungstest1_lesen3: T.GeneratedLesen3 = {
    title: "Tipps für junge Auszubildende",
    questions: [
        { id: 10, question: "Martha: Ich habe eine einfache Frage. Wie viele Tage Urlaub sollte ein Azubi unter 18 Jahren bekommen? Bei uns in der Firma haben fast alle Azubis unter 18 Jahren 24 Urlaubstage. Sie haben auch eine 40-Stunden-Woche, brauchen aber samstags nicht zu arbeiten. Wie ist das bei euch? Antwortet mal fleißig, wenn's geht, mit einem Link zum Gesetz." },
        { id: 11, question: "Tomas: Hallo Leute, unser Chef möchte, dass wir auch am Samstag arbeiten. Wir sind noch in der Ausbildung. Wir haben gehört, dass Auszubildende am Samstag nicht arbeiten dürfen. Kann jemand schnell Auskunft geben?" },
        { id: 12, question: "Egle: Eine Frage an alle. Hat jemand hier schon Erfahrungen gemacht? Ich hatte vor Monaten Urlaub beantragt, dann wurde ich zwei Tage vorher krank. Ich musste eine Woche zu Hause bleiben. Danach konnte ich dann zu meiner Familie nach Litauen in Urlaub fahren. Mein Chef sagt nun, dass ich Pech hatte, weil ich im Urlaub krank war. Die Krankentage hat er mir als Urlaubstage abgezogen. Eine Kollegin sagt, ich soll mich beschweren. Was soll ich tun?" },
        { id: 13, question: "Paul: Bei uns erhalten junge Leute unter 18 Jahren in der Ausbildung nur 25 Tage Urlaub. Wenn sie über 18 Jahre alt sind, kriegen sie sogar nur 24 Tage. Ich habe gehört, dass viele Betriebe einen Betriebsrat und eine Betriebsvereinbarung dazu haben. Was können wir hier machen, um mehr Informationen zu bekommen?" }
    ],
    texts: [
        { id: "a", text: "Suszanna, vor 3 Stunden\nIch finde es total ungerecht, dass minderjährige Azubis mehr Urlaub bekommen als volljährige. Man sagt doch immer, jüngere Menschen seien belastbarer als ältere. Bei uns ist das aber auch so." },
        { id: "b", text: "Hanna, vor 56 Minuten\nAlso, grundsätzlich ist der Samstag ein ganz normaler Werktag, ihr dürft da also auch arbeiten. Geschützt sind allerdings minderjährige Auszubildende, die nur dann samstags arbeiten dürfen, wenn sie dafür in derselben oder der darauf-folgenden Woche einen Tag frei machen dürfen." },
        { id: "c", text: "Veronica, vor 9 Stunden\nKrankheitszeiten haben keinen Einfluss auf den Urlaubsanspruch. Die Fehltage dürfen nicht auf den Urlaubsanspruch angerechnet werden. Im Gegenteil: Erkrankt der Azubi im Urlaub, werden die Krankentage nicht auf den Urlaub angerechnet, wenn er eine Krankmeldung vorlegt." },
        { id: "d", text: "Franziska, vor 42 Minuten\nUrlaub ist Urlaub und Krankheit ist Krankheit. Wenn du krank bist, musst du das in der Berufsschule melden. Am besten, du reichst das Attest vom Arzt dort ein. Mach das aber möglichst sofort, sonst fehlen dir eventuell einige Tage in deiner Berufsschule." },
        { id: "e", text: "Chiara, vor 3 Stunden\nSamstags arbeiten ist immer blöd. Ich mache das auch nicht gerne. Aber manchmal muss es eben sein. Viele ältere Kollegen müssen auf jeden Fall Samstag ran. Ich würde das auch unbedingt machen, das macht einen guten Eindruck!" },
        { id: "f", text: "Louis, vor 49 Minuten\nDas kann eigentlich nicht sein, denn das Gesetz schreibt vor, dass minderjährige Auszubildende mindestens 25 Werktage Urlaub haben müssen. Die wöchentliche Arbeitszeit beträgt für Minderjährige maximal 40 Stunden, Azubis über 18 dürfen sogar 48 Stunden pro Woche arbeiten, allerdings verteilt auf 6 Tage. Den Link dazu findest du unter www.azubi-azubine.de." }
    ],
    solutions: { "10": "f", "11": "b", "12": "c", "13": "x" },
    explanations: {
        "10": "Martha fragt nach der Anzahl der Urlaubstage für unter 18-Jährige. Louis (f) gibt die exakte Antwort: 'mindestens 25 Werktage'.",
        "11": "Tomas fragt, ob Azubis am Samstag arbeiten müssen. Hanna (b) erklärt die Regelung genau: 'grundsätzlich ist der Samstag ein ganz normaler Werktag'.",
        "12": "Egle war im Urlaub krank und die Tage wurden abgezogen. Veronica (c) erklärt die Rechtslage: 'Erkrankt der Azubi im Urlaub, werden die Krankentage nicht auf den Urlaub angerechnet'.",
        "13": "Paul fragt nach Möglichkeiten, mehr Informationen zu bekommen (Betriebsrat etc.). Keiner der Texte geht auf dieses Thema ein, daher gibt es keine passende Antwort (x)."
    }
};

const uebungstest1_lesen4: T.GeneratedLesen4 = {
    protocolTitle: "Protokoll",
    protocolContent: "19. Februar 20XX, 10.00-11.45 Uhr\nKonferenzraum 7, Ort: Neuburger Allee 28, 87341 Ballhausen\n\nAnwesende:\nMaria Loppinet (ML, Geschäftsführung), Lukas Meier (LM, Leitung Einkauf), Magda Nauner (MN, Leitung Personal), Gert Schrader (GS, Leitung Produktion), Peter Schuldt (PS, Leitung Verkauf), Katja Stevens (KS, Leitung Qualitätskontrolle), Volha Schäfer (VS, Leitung Finanzen)\nGast: Wanda Lubic (WL, IT-Beauftragte),\nSitzungsleitung: Magda Nauner\nProtokollantin: Volha Schäfer\n\nTagesordnungspunkte\n1 Begrüßung und Genehmigung des letzten Protokolls\n2 Stand des Projekts „Fertigungsanlage\"\n3 Berichte\n4 Neue Mitarbeiterinnen und Mitarbeiter\n5 Update der Software\n6 Sonstiges\n\nTOP 1 Begrüßung und Genehmigung des letzten Protokolls\nMN begrüßt Frau Loppinet und alle Leiterinnen und Leiter zur heutigen Sitzung. Sie bittet um Genehmigung des Protokolls der letzten Sitzung. Nach Handzeichen wird das Protokoll der Sitzung vom 15.01. ohne weitere Änderungen und Ergänzungen einstimmig genehmigt.\n\nTOP 2 Stand des Projekts „Fertigungsanlage“\nLM gibt einen Überblick zum Projekt „Fertigungsanlage“. Er berichtet über den Auftrag an eine Firma aus Italien, die bereits ähnliche Anlagen hergestellt und aufgebaut hat. Die italienische Firma kommt nächsten Monat, um sich vor Ort ein Bild von unseren Werkshallen II und IV zu machen, wo die Anlage stehen soll. Der genaue Termin steht noch nicht fest. Wenn Werkshalle II oder IV als geeignet erscheint, wird unmittelbar mit der Herstellung der Fertigungsanlage in Italien begonnen. Die Montage der Anlage ist dann einige Monate später. Wie geplant soll die neue Fertigungsanlage im folgenden Frühjahr betriebsbereit sein. Sollte keine der beiden Werkshallen für den Aufbau der Fertigungsanlage groß genug sein, müssten wir zuerst eine komplett neue Werkshalle auf dem südlichen Werksgelände errichten lassen. Dadurch könnte sich die Inbetriebnahme einer neuen Fertigungsanlage um mindestens 8 bis 9 Monate verschieben.\n\nTOP 3 Berichte\nGS berichtet über die ohne große Probleme laufende Produktion der Metallkästen und Metallgehäuse, die sehr nachgefragt sind. Bei noch größerer Nachfrage nach Metallgehäusen könnte jedoch die derzeitige Fertigungsanlage nicht ausreichen. GS freut sich daher über die Planung einer neuen Fertigungsanlage.\nPS legt neue Verkaufszahlen vor, die im letzten Quartal 20 Prozent über dem vergleichbaren Quartal des Vorjahrs liegen. Besonders die Metallgehäuse für den Hochbau zeigen sehr gute Verkaufszahlen. PS erwähnt hier einen großen Auftrag aus Kasachstan, der für das hohe Auftragsvolumen ausschlaggebend ist.\n\nTOP 4 Neue Mitarbeiterinnen und Mitarbeiter\nMN nennt die Namen von fünf neuen Mitarbeiterinnen und Mitarbeitern, drei Frauen und zwei Männern, die ab dem 1. des Monats im Betrieb in Vollzeit tätig sind.\n\nTOP 5 Update der Software\nWL spielt am kommenden Freitag ab 19 Uhr ein Software-Update auf unser Computersystem. Daher darf am Freitag ab 19 Uhr niemand am Computer arbeiten. Die leicht überarbeitete Software hat einige Neuerungen. Allen Mitarbeiterinnen und Mitarbeitern werden diese Neuerungen in einem halbtägigen Info-Workshop demonstriert. Es wird zeitversetzte Workshops geben. Die Termine dafür werden noch bekannt gegeben.\n\nTOP 6 Sonstiges\nML berichtet über den Stand der Planung eines Sommerfests, das etwas größer als in den vergangenen Jahren sein soll. Alle wichtigen Kunden und großen Lieferanten werden eingeladen. ML bittet alle Leiterinnen und Leiter, sich den 31. Juli freizuhalten. Der Ort steht auch schon fest. ML möchte ihn aber noch nicht nennen. Es soll eine Überraschung für alle sein, da der 31. Juli auch ihr 60. Geburtstag ist, den sie mit allen feiern möchte.",
    questions: [
        { id: 14, question: "Das Protokoll", type: 'multiple_choice', options: [{ id: 'a', text: 'der letzten Sitzung ist nach Überarbeitung genehmigt.' }, { id: 'b', text: 'nennt die Teilnehmer der Januar-Sitzung.' }, { id: 'c', text: 'wird heute von Frau Schäfer geschrieben.' }], solution: 'c', explanation: "Richtig ist (c), da bei den Anwesenden steht: 'Protokollantin: Volha Schäfer'." },
        { id: 15, question: "Die neue Fertigungsanlage", type: 'multiple_choice', options: [{ id: 'a', text: 'kommt in die Werkshalle IV.' }, { id: 'b', text: 'steht in einem Neubau.' }, { id: 'c', text: 'wird in Italien gebaut.' }], solution: 'c', explanation: "Richtig ist (c). Im Text steht unter TOP 2: '...wird unmittelbar mit der Herstellung der Fertigungsanlage in Italien begonnen.'" },
        { id: 16, question: "Metallkästen und Metallgehäuse", type: 'multiple_choice', options: [{ id: 'a', text: 'lassen sich nur in Deutschland verkaufen.' }, { id: 'b', text: 'sind eine Belastung für die Produktion.' }, { id: 'c', text: 'zeigen steigende Verkaufszahlen.' }], solution: 'c', explanation: "Richtig ist (c). Unter TOP 3 berichtet PS über neue Verkaufszahlen, die '20 Prozent über dem vergleichbaren Quartal des Vorjahrs liegen'." },
        { id: 17, question: "Das Update der Software", type: 'multiple_choice', options: [{ id: 'a', text: 'erfordert ein neues Computersystem.' }, { id: 'b', text: 'schließt einen eintägigen Workshop mit ein.' }, { id: 'c', text: 'wird am Freitag installiert.' }], solution: 'c', explanation: "Richtig ist (c). Unter TOP 5 steht: 'WL spielt am kommenden Freitag ab 19 Uhr ein Software-Update auf unser Computersystem.'" },
        { id: 18, question: "Die Geschäftsführerin", type: 'multiple_choice', options: [{ id: 'a', text: 'berichtet über Ort und Termin eines Sommerfests.' }, { id: 'b', text: 'erwartet eine genaue Planung des Sommerfests.' }, { id: 'c', text: 'möchte zum Sommerfest Kunden und Lieferanten einladen.' }], solution: 'c', explanation: "Richtig ist (c). Unter TOP 6 berichtet ML, dass 'Alle wichtigen Kunden und großen Lieferanten werden eingeladen'." }
    ]
};

const uebungstest1_lesen_schreiben1: T.GeneratedLesenSchreiben1 = {
    forwardingMessage: "Hallo,\n\nunten stehende E-Mail erreichte mich gestern. Bitte kümmern Sie sich darum und antworten Sie dem Kunden höflich. Herr Stemmler ist seit Jahren Kunde bei uns und ich möchte ihn ungern verlieren. Sie können ihm ruhig den Grund für unsere aktuellen Probleme nennen. Ganz wichtig: Bitte schreiben Sie Herrn Stemmler auch, wie wir diese Probleme zukünftig lösen werden.",
    emailFrom: "Frank Stemmler",
    emailTo: "Marisa Leon",
    emailSubject: "Beschwerde Verschlechterung des Services",
    emailBody: "Sehr geehrte Frau Leon,\n\nleider bin ich mit Ihrem Service gar nicht mehr zufrieden. Sie führen bei uns die tägliche Reinigung aller Büroräume aus. Dazu gehört auch, in den Küchen aufzuräumen und die Konferenzräume für den nächsten Tag vorzubereiten. Bisher waren wir mit Ihrem Personal sehr zufrieden.\nIn den letzten drei Wochen kam es immer wieder vor, dass vor allem die Konferenzräume nicht ordentlich waren. Das führt zu Problemen, wenn dort am nächsten Tag bereits am Vormittag eine Besprechung stattfindet. Wir können uns nicht auf die Qualität Ihrer Arbeit verlassen und müssen selbst aufräumen. Auch die Reinigung der Büros und Küchen war in letzter Zeit oft nicht zufriedenstellend.\n\nBitte sorgen Sie wieder für einen einwandfreien Service in gewohnter Qualität.\nIch erwarte Ihre Antwort bis kommenden Freitag.",
    questions: [
        { id: 19, question: "Herr Stemmler", type: 'multiple_choice', options: [{ id: 'a', text: 'beschwert sich über Probleme während einer Konferenz.' }, { id: 'b', text: 'ist mit der Reinigung der Konferenzräume unzufrieden.' }, { id: 'c', text: 'möchte für den Reinigungsservice anderes Personal.' }], solution: 'b', explanation: "Richtig ist (b). Herr Stemmler schreibt: '...dass vor allem die Konferenzräume nicht ordentlich waren.'" },
        { id: 20, question: "Die Probleme", type: 'multiple_choice', options: [{ id: 'a', text: 'bestehen schon länger.' }, { id: 'b', text: 'sind seit einigen Wochen zu beobachten.' }, { id: 'c', text: 'treten seit drei Monaten auf.' }], solution: 'b', explanation: "Richtig ist (b). Er schreibt: 'In den letzten drei Wochen kam es immer wieder vor...'. Drei Wochen sind 'einige Wochen'." }
    ]
};

const uebungstest1_horen1: T.GeneratedHoren1 = {
    conversations: [
        { id: 1, title: "Gespräch 1 (Aufgaben 22-23)", transcriptSource: { type: 'text', value: "SOUSCHEF: Okay, Rafael. Unsere Küche hast du ja schon gesehen. Hier rechts wird nur Fleisch zubereitet, dort drüben Fisch, und hier, wo wir sind, da wird das Gemüse gewaschen. Jeder von uns hat ja seinen festen Zuständigkeitsbereich, also seinen Posten. Du bist für das Gemüse und die Beilagen verantwortlich.\nKOCH: Ja, das haben wir im Vorstellungsgespräch so geklärt. Und ich soll auch Eierspeisen zubereiten.\nSOUSCHEF: Richtig. Die Posten der anderen Kollegen erkläre ich dir dann später. Ach, das Wichtigste ist, dass du dich selbst um deine Geräte kümmern musst, also ich meine die Pflege und die Instandhaltung von Messern, Schüsseln usw. Und wenn du neue Geräte brauchst, meld' dich bitte sofort.\nKOCH: Ja, okay. Muss ich mich eigentlich auch um die Vorräte kümmern? Oder macht jemand anders den Einkauf?\nSOUSCHEF: Das macht der Küchenchef persönlich. Er überprüft jeden Mittag auch die Bestände der frischen Lebensmittel wie Gemüse und Obst, und er erledigt die Bestellungen.\nKOCH: Alles klar. Ich nehme an, dass wir jeden Morgen eine Einsatzbesprechung haben?\nSOUSCHEF: Ja, klar, die ist immer um halb neun. Und dauert ungefähr 20 Minuten. Um spätestens neun müssen wir mit der Arbeit anfangen, damit zur Mittagszeit alle Speisen fertig sind.\nKOCH: Das macht Sinn. Das Essen muss ja pünktlich auf die Tische.\nSOUSCHEF: Eben. Ach, und noch eine wichtige Sache. Darüber hatten wir ja schon kurz gesprochen ... Wie verhält man sich, wenn ein Feuer ausbricht? In einer Küche kann ja immer mal was passieren. Ich habe die Hinweise für dich ausgedruckt. Lies dir das bitte unbedingt aufmerksam durch. Da stehen auch noch andere wichtige Infos und Vorschriften zur Sicherheit und zum gesunden Arbeiten drin.\nKOCH: Mach ich. Bei Fragen kann ich mich doch an dich wenden?\nSOUSCHEF: Na klar! Immer!"}, questions: [
            { id: 22, question: "Der Vorgesetzte erklärt Rafael seine heutigen Aufgaben.", type: 'richtig_falsch', solution: 'falsch', explanation: "Falsch. Der Vorgesetzte erklärt die Arbeitsbereiche und Verantwortlichkeiten (Gemüse, Gerätepflege), aber nicht die konkreten Aufgaben für den heutigen Tag." },
            { id: 23, question: "Rafael", type: 'multiple_choice', options: [{ id: 'a', text: 'ist verantwortlich für die Lagerbestände der frischen Lebensmittel.' }, { id: 'b', text: 'muss seine eigenen Arbeitsgeräte mitbringen.' }, { id: 'c', text: 'soll sich mit den Regeln für Arbeitsschutz vertraut machen.' }], solution: 'c', explanation: "Richtig ist (c). Der Souschef gibt ihm ausgedruckte Hinweise und sagt: 'Lies dir das bitte unbedingt aufmerksam durch... Vorschriften zur Sicherheit...'" }
        ]},
        { id: 2, title: "Gespräch 2 (Aufgaben 24-25)", transcriptSource: { type: 'text', value: "STATIONSLEITERIN: Okay, meine Lieben. Lasst uns die Einsätze für die kommende Woche besprechen. Zur Information für unsere beiden neuen Kollegen: Nächste Woche beginnt das Oktoberfest hier in München. In der Regel haben wir hier in der Notaufnahme in dieser Zeit dreimal so viele Patienten wie sonst.\nPFLEGER PAWEL: Da wird es wohl nichts mit meinem freien Tag am Freitag. Oder was meinst du, Andrea?\nSTATIONSLEITERIN: Nein, Pawel, ich fürchte, das kannst du vergessen. Ich brauche hier jeden Einzelnen von euch. Die Nachtschicht muss verdoppelt werden. Samira, könntest du an vier Tagen die Schicht von 22 Uhr bis morgens um sechs übernehmen? Für die anderen drei Tage werde ich Jasmin fragen.\nPFLEGERIN SAMIRA: Theoretisch ja, Andrea, aber ich habe noch nicht so viel Erfahrung hier bei euch in der Notaufnahme.\nSTATIONSLEITERIN: Das macht nichts, Samira, du arbeitest mit Manuela zusammen. Sie ist ja sehr erfahren und kennt sich bestens aus. Es wird hauptsächlich darum gehen, kleinere Verletzungen zu behandeln. Und um die schweren Fälle kümmern sich wie immer Peter und Dr. Kranz.\nPFLEGERIN KATHARINA: Ach, Entschuldigung, Andrea. Aber wir brauchen auch mindestens eine Person mehr in der Anmeldung. Du weißt doch, da herrscht Chaos zu dieser Zeit.\nSTATIONSLEITERIN: Ja, richtig, Katharina. Das seh ich auch so. Es wird echt knapp. Sagt mal, kann einer von euch Doppelschicht machen?\nPFLEGER PAWEL: Okay, Andrea, wenn ich Freitag sowieso hier bin, dann kann ich am Samstag oder Sonntag auch eine Doppelschicht machen. Dafür würde ich mir danach gern ein paar Tage frei nehmen. Wäre das in Ordnung?"}, questions: [
            { id: 24, question: "Die Stationsleitung möchte die Arbeitsplanung für nächste Woche machen.", type: 'richtig_falsch', solution: 'richtig', explanation: "Richtig. Die Stationsleiterin beginnt mit den Worten: 'Lasst uns die Einsätze für die kommende Woche besprechen.'" },
            { id: 25, question: "Während des Oktoberfests benötigt die Notaufnahme", type: 'multiple_choice', options: [{ id: 'a', text: 'besonders erfahrene Pflegekräfte.' }, { id: 'b', text: 'keine weiteren Mitarbeiter an der Anmeldung.' }, { id: 'c', text: 'zusätzliches Personal für die Nachtschicht.' }], solution: 'c', explanation: "Richtig ist (c). Die Stationsleiterin sagt: 'Die Nachtschicht muss verdoppelt werden.'" }
        ]},
        { id: 3, title: "Gespräch 3 (Aufgaben 26-27)", transcriptSource: { type: 'text', value: "SACHBEARBEITERIN: Hallo, hier ist Martini vom Unternehmen UniTech in Bonn, guten Tag. Wir sind auf der Suche nach einer Maschine, mit der man Metall exakt schneiden kann. In Ihrem Katalog habe ich eine Säge gefunden, die vielleicht in Frage kommt. Es ist die Universal Bandsäge AS 380. Kann ich Ihnen dazu einige Fragen stellen?\nLIEFERANT: Gerne doch, Frau Martini. Dieses Modell wird vor allem beim präzisen Sägen von Rohren verwendet. Man kann aber auch alle anderen Metallgegenstände bearbeiten. Ich schätze, das ist das, was Sie brauchen?\nSACHBEARBEITERIN: Genau. Die technischen Informationen habe ich gelesen. Aber ich habe keine Information darüber gefunden, ob sich das Gerät automatisch ausschaltet.\nLIEFERANT: Ja, natürlich, das Gerät schaltet selbstständig ab.\nSACHBEARBEITERIN: Gut, das ist uns wichtig, denn es vermeidet Unfälle. Und noch eine Frage: Ist der blaue Arbeitstisch, auf dem die Maschine hier im Bild zu sehen ist, im Preis mit inbegriffen?\nLIEFERANT: Selbstverständlich, Frau Martini. Wir können ihn übrigens auch in einer anderen Farbe liefern. Auf Anfrage drucken wir auch Ihr Firmenlogo darauf.\nSACHBEARBEITERIN: Das wird nicht nötig sein. Aber eines wäre uns noch wichtig: Ist die Bedienungsanleitung der Maschine auch auf Englisch verfügbar? Das wäre für einige unserer Mitarbeiter eine große Hilfe.\nLIEFERANT: Hm, leider nein. Uns liegt nur die deutsche Fassung vor.\nSACHBEARBEITERIN: Ja, okay, da kann man nichts machen. Aber die Säge klingt interessant. Ich spreche nochmal mit meiner Chefin und rufe Sie dann in den kommenden Tagen an."}, questions: [
            { id: 26, question: "Frau Martini von der Firma UniTech möchte ein Gerät umtauschen.", type: 'richtig_falsch', solution: 'falsch', explanation: "Falsch. Frau Martini möchte kein Gerät umtauschen, sie ist 'auf der Suche nach einer Maschine' und stellt Fragen zu einem neuen Gerät." },
            { id: 27, question: "Die Firma UniTech möchte", type: 'multiple_choice', options: [{ id: 'a', text: 'eine Maschine, die sofort geliefert werden kann.' }, { id: 'b', text: 'ein Gerät, das sich automatisch abschaltet.' }, { id: 'c', text: 'eine Säge, auf die das Firmenlogo gedruckt wird.' }], solution: 'b', explanation: "Richtig ist (b). Frau Martini fragt, ob sich das Gerät automatisch ausschaltet, und der Lieferant bestätigt dies. Sie sagt daraufhin: 'Gut, das ist uns wichtig...'" }
        ]}
    ]
};

const uebungstest1_horen2: T.GeneratedHoren2 = {
    title: "Hören Teil 2",
    transcripts: [
        { id: 28, transcriptSource: { type: 'text', value: "MAJA: Entschuldigung, da muss ich kurz rangehen, das ist meine Tochter.\nDENIS: Maja, du kannst jetzt nicht telefonieren, unser Meeting fängt jetzt an.\nMAJA: Denis, das musst du doch verstehen! Vielleicht ist es ein Notfall.\nDENIS: Maja, wir fangen jetzt mit dem Meeting an. So schlimm wird es nicht sein. Meine Tochter ruft auch ständig an und es ist nie ein Notfall. Die Kinder müssen lernen, dass sie uns auf der Arbeit nicht jederzeit anrufen können.\nMAJA: Ach Denis, meine Tochter ist doch viel jünger als deine. Ich mach mir eben Sorgen.\nDENIS: Maja, die halbe Stunde wird deine Tochter auch ohne dich schaffen. Komm jetzt!" } }, 
        { id: 29, transcriptSource: { type: 'text', value: "ELKE: Dalia, du siehst aber schlecht aus. Ist was?\nDALIA: Ach, mein Kleiner hat die ganze Nacht geweint. Er bekommt Zähne. Ich habe kaum geschlafen.\nELKE: Oh je, das kenne ich. Aber gleich haben wir doch diese Besprechung mit unserem Großkunden. Du weißt, der Termin ist wichtig. Du musst jetzt fit sein.\nDALIA: Ja, ich weiß.\nELKE: Können wir was machen, damit du dich besser fühlst?\nCARL: Wisst ihr was? Ich mache uns jetzt allen erst einmal einen starken Kaffee. Ich hatte nämlich auch eine schlaflose Nacht. Das kennen wir doch alle.\nDALIA: Ihr seid super. Tausend Dank!" } }, 
        { id: 30, transcriptSource: { type: 'text', value: "FIONA: Martin, ich habe gehört, du arbeitest jetzt nur noch halbtags.\nMARTIN: Ja! Wir haben unser zweites Kind bekommen, und ich möchte einfach mehr Zeit mit meiner Familie verbringen.\nTINA: Oh, ich wünschte, das hätte mein Mann damals auch gemacht. Als unser zweiter Sohn kam, hat er sogar noch mehr gearbeitet. Und ich war alleine mit den Kindern und dem Job.\nFIONA: Das muss schwer gewesen sein. Wenn mein Mann und ich irgendwann Kinder haben, wollen wir auf jeden Fall beide nicht mehr Vollzeit arbeiten.\nMARTIN: Das finde ich gut. Mittlerweile wollen ja auch immer mehr Männer ihre Frauen zu Hause unterstützen, wenn ein Baby kommt. Das ist wirklich eine gute Entwicklung.\nTINA: Stimmt. Da hat sich in den letzten Jahren viel getan." } }, 
        { id: 31, transcriptSource: { type: 'text', value: "DORIS: Hallo Yolanda. Da bist du ja endlich!\nYOLANDA: Entschuldige bitte, Doris. Ich weiß, ich bin schon wieder zu spät. Meine Tochter hat heute schulfrei und meine Mutter ist krank und kann leider doch nicht auf sie aufpassen. Und außerdem ...\nDORIS: Yolanda, bitte! Ich weiß, es ist nicht leicht, Arbeit und Familie unter einen Hut zu bringen, aber Irina hat auch zwei kleine Kinder und ist jeden Tag pünktlich.\nIRINA: Ja, Yolanda, bei mir ist das auch nicht immer leicht, die Kinderbetreuung zu organisieren. Mittlerweile habe ich für den Notfall die Telefonnummern von drei Babysittern, auf die ich mich wirklich verlassen kann.\nDORIS: Vielleicht könnt ihr ja die Nummern austauschen." } }
    ],
    sentences: [
        { id: 'a', text: "Die meisten Frauen verlassen sich bei der Kinderbetreuung auf ihre Mütter." },
        { id: 'b', text: "Eine Frau, die Kinder hat, sollte nicht arbeiten gehen." },
        { id: 'c', text: "Eltern von kleinen Kindern kommen manchmal müde zur Arbeit." },
        { id: 'd', text: "Frauen wünschen sich bei der Kinderbetreuung Unterstützung durch die Väter." },
        { id: 'e', text: "Kinderbetreuung muss gerade für Notfälle perfekt organisiert sein." },
        { id: 'f', text: "Man kann nicht immer für die Kinder erreichbar sein." }
    ],
    solutions: { "28": "f", "29": "c", "30": "d", "31": "e" },
    explanations: {
        "28": "Denis sagt zu Maja, dass Kinder lernen müssen, dass Eltern bei der Arbeit nicht immer erreichbar sind.",
        "29": "Dalia ist müde, weil ihr Kind die ganze Nacht geweint hat. Sie kommt müde zur Arbeit.",
        "30": "Tina wünscht sich, ihr Mann hätte damals auch mehr geholfen. Das impliziert den Wunsch nach mehr Unterstützung durch die Väter.",
        "31": "Irina erklärt, wie sie ihre Kinderbetreuung für Notfälle mit Babysittern organisiert hat, was zeigt, wie wichtig eine gute Organisation ist."
    }
};

const uebungstest1_horen3: T.GeneratedHoren3 = {
    presentationTitle: "Neue Alarmanlage",
    transcriptSource: { type: 'text', value: "MANN: Guten Morgen! Wie ihr alle wisst, haben wir beschlossen, hier in unserer Schreinerei eine Alarmanlage zu installieren. Nächste Woche wird die Anlage eingebaut. Deshalb werde ich euch jetzt ein paar Informationen dazu geben. Viele werden wahrscheinlich denken, dass die Gefahr eines Einbruchs hier bei uns in der Schreinerei nicht allzu groß ist und sich die Kosten für eine teure Alarmanlage nicht lohnen. Aber da täuscht man sich. Laut eines Polizeiberichts hat es im letzten Jahr allein in unserem Gebiet 17 Einbrüche gegeben. Und wie ihr ja wisst, haben wir in unserer Werkstatt teure Maschinen: Allein die neue Schleifmaschine hat einen Wert von über 80.000 Euro. Dazu kommt dann noch die neue Büroausstattung mit über 50.000 Euro. Die Versicherung hat uns daher dringend zur Installation einer Alarmanlage geraten.\nZWISCHENFRAGE FRAU: Heißt das, Thomas, dass die Versicherung bei einem Einbruch nicht zahlt, wenn man keine Alarmanlage hat?\nMANN: Ja, das könnte passieren, Susanne. Deshalb ist es gut, dass wir jetzt auch endlich eine haben. Wir mussten uns entscheiden zwischen einer herkömmlichen verkabelten Anlage oder einer Funkanlage. Die verkabelte Version ist zwar günstiger, hat aber den Nachteil, dass sie leicht von Einbrechern durchgeschnitten werden kann und nicht mehr funktioniert. Deshalb fiel die Wahl auf eine Funkanlage, denn damit ist die Auslösung des Alarms wesentlich sicherer.\nZWISCHENFRAGE MANN: Aber was passiert, wenn es doch zum Einbruch kommt?\nMANN: In diesem Fall wird sofort die Polizei oder ein Sicherheitsdienst informiert.\nZWISCHENFRAGE FRAU: Thomas, sag uns doch noch, wer das Ganze eigentlich einbaut?\nMANN: Damit haben wir die Firma Grüner Sicherheitssysteme GmbH beauftragt. Die sind sowohl für die Installation als auch für die Wartung der Anlage zuständig.\nZWISCHENFRAGE MANN: Wo werden die einzelnen Elemente der Anlage denn montiert?\nMANN: Gute Frage. Das gesamte System besteht aus der Zentrale und weiteren Elementen, wie zum Beispiel den Bewegungsmeldern. Die Zentraleinheit, wird direkt neben der Eingangstür auf der linken Seite angebracht. Die Bewegungsmelder werden sowohl innen als auch außen befestigt. Einer kommt in die Werkstatt, einer vor die Büros der Geschäftsführung und drei weitere auf unser Außengelände. Es wird auch eine Kamera geben. Sie wird am Tor von unserem Haupteingang angebracht.\nZWISCHENFRAGE MANN: Ich hätt' noch eine Frage, Thomas. Wer von uns soll die Anlage bedienen?\nMANN: Dazu komme ich jetzt, Frank. Die Aktivierung und Deaktivierung funktioniert über Knopfdruck an der Zentrale oder in Ausnahmefällen über eine App. Wir haben uns gegen die Bedienung per Fernbedienung entschieden. Nachdem man den Code für die Aktivierung eingegeben hat, hört man ein Signal und eine Stimme mit der Ansage „Die Alarmanlage ist aktiviert\". Der Signalknopf leuchtet dann rot. Wer morgens als Erster in die Firma kommt, muss die Anlage deaktivieren. Auch hier ertönt ein entsprechendes Signal und der Signalknopf leuchtet blau." },
    questions: [
        { id: 32, question: "Eine Alarmanlage", type: 'multiple_choice', options: [{id: 'a', text: 'ist von der Polizei vorgeschrieben.'}, {id: 'b', text: 'kostet ungefähr 50.000 Euro.'}, {id: 'c', text: 'wird von der Versicherung empfohlen.'}], solution: 'c', explanation: "Richtig ist (c). Im Transkript sagt der Mann: 'Die Versicherung hat uns daher dringend zur Installation einer Alarmanlage geraten.'" },
        { id: 33, question: "Die Alarmanlage", type: 'multiple_choice', options: [{id: 'a', text: 'ist nur am Wochenende angeschaltet.'}, {id: 'b', text: 'sendet per Funk ein Signal an die Polizei.'}, {id: 'c', text: 'hat die höchste Sicherheitsstufe.'}], solution: 'b', explanation: "Richtig ist (b). Die Anlage ist eine Funkanlage. Bei einem Einbruch wird 'sofort die Polizei oder ein Sicherheitsdienst informiert'." },
        { id: 34, question: "Die Firma Grüner Sicherheitssysteme GmbH", type: 'multiple_choice', options: [{id: 'a', text: 'bringt eine Kamera am Haupttor an.'}, {id: 'b', text: 'installiert Bewegungsmelder neben der Eingangstür.'}, {id: 'c', text: 'montiert die Zentraleinheit vor dem Büro der Geschäftsführung.'}], solution: 'a', explanation: "Richtig ist (a). Der Mann erklärt: 'Es wird auch eine Kamera geben. Sie wird am Tor von unserem Haupteingang angebracht.'" },
        { id: 35, question: "Das Ein- und Ausschalten der Alarmanlage", type: 'multiple_choice', options: [{id: 'a', text: 'erfolgt immer per Fernbedienung.'}, {id: 'b', text: 'kann nur über eine App erfolgen.'}, {id: 'c', text: 'wird über die Zentraleinheit gesteuert.'}], solution: 'c', explanation: "Richtig ist (c). Der Mann erklärt, dass die Aktivierung und Deaktivierung über 'Knopfdruck an der Zentrale' funktioniert." }
    ]
};

const uebungstest1_horen4: T.GeneratedHoren4 = {
    messages: [
        { id: 36, transcriptSource: { type: 'text', value: "Hallo, hier ist Annie. Mir ist meine Tasche mit meinem Laptop gestohlen worden. Und jetzt habe ich die Unterlagen für die Besprechung nicht mehr. An euch hab' ich eine dringende Bitte: Auf meinem Computer im Büro befinden sich alle Unterlagen zum Sommerkatalog. Könnt ihr mir das alles als E-Mail schicken, damit ich es für das Treffen habe? Und Monika soll bitte sofort im Hotel anrufen. Die sollen noch einen Laptop in den Besprechungsraum stellen. Im Raum brauche ich auch eine Internetverbindung. Danke euch." }, question: { id: 36, question: "Annie", type: 'multiple_choice', options: [{id:'a', text:'braucht einen Laptop vom Hotel.'}, {id:'b', text:'hat die Unterlagen ins Internet gestellt.'}, {id:'c', text:'hat ihren Laptop im Hotel vergessen.'}], solution: 'a', explanation: "Richtig ist (a). Annie bittet Monika, im Hotel anzurufen, damit diese 'noch einen Laptop in den Besprechungsraum stellen'." }},
        { id: 37, transcriptSource: { type: 'text', value: "Moin alle zusammen! Julian hier. Wie ihr auf unserem Plan sehen könnt, bin ich für die Frühschicht morgen, also am Samstag, und die Spätschicht am Sonntag eingetragen. Dummerweise habe ich mir gerade die Hand ziemlich verletzt und bin gerade beim Arzt. Er hat schon gesagt, dass ich einige Tage nicht arbeiten darf. Ich hoffe, jemand kann kurzfristig für mich einspringen? Auch wenn ich nichts daran ändern kann, würde ich gern hören, ob es klappt." }, question: { id: 37, question: "Julian", type: 'multiple_choice', options: [{id:'a', text:'meldet sich für das Wochenende krank.'}, {id:'b', text:'muss in der kommenden Woche zum Arzt.'}, {id:'c', text:'soll am Wochenende einen Kollegen vertreten.'}], solution: 'a', explanation: "Richtig ist (a). Julian sagt, er hat sich die Hand verletzt, ist beim Arzt und darf einige Tage nicht arbeiten, weshalb er für seine Schichten am Wochenende ausfällt." }},
        { id: 38, transcriptSource: { type: 'text', value: "Hallo, hier ist Jessica Maler vom Print Lieferservice. Ihnen wurde heute Vormittag Papier für Ihre Drucker geliefert. Der Lieferant hat leider die Rechnung nicht mitgenommen, die liegt hier nämlich noch. Die kommt dann später noch per Post. Übrigens, wir haben im Moment auch besonders günstige Angebote für unseren Papier-Aboservice, d.h., Ihnen würde in regelmäßigen Abständen dann automatisch neues Papier geliefert. Der Vorteil ist, dass man dann nur einmal im Quartal eine Rechnung erhält und nicht mehr für jede Bestellung bezahlt. Falls Sie daran Interesse haben, melden Sie sich gerne." }, question: { id: 38, question: "Jessica Maler", type: 'multiple_choice', options: [{id:'a', text:'bittet um Bezahlung der Rechnung.'}, {id:'b', text:'liefert nur einmal im Quartal Papier.'}, {id:'c', text:'schickt die Rechnung nach.'}], solution: 'c', explanation: "Richtig ist (c). Jessica Maler informiert, dass der Lieferant die Rechnung vergessen hat und diese 'später noch per Post' kommt." }},
        { id: 39, transcriptSource: { type: 'text', value: "Hallo! Petra hier. Ich war gerade in dem italienischen Restaurant, wo wir unsere Weihnachtsfeier machen wollten. Problem: Erstens haben sie gar keinen Platz für 50 Leute. Zweitens sind sie ausgebucht bis Ende Dezember, so dass wir im Januar feiern müssten. Aber das Steakrestaurant nebenan hat einen Partysaal und noch zwei freie Termine im Dezember, den 15.12. und den 20.12. Das wäre doch eine tolle Idee, oder nicht? Wir müssen aber bald entscheiden. Lass uns morgen darüber sprechen." }, question: { id: 39, question: "Petra", type: 'multiple_choice', options: [{id:'a', text:'hat einen Partyraum beim Italiener reserviert.'}, {id:'b', text:'schlägt vor, im Steakhaus zu feiern.'}, {id:'c', text:'verschiebt die Feier auf Januar.'}], solution: 'b', explanation: "Richtig ist (b). Da das italienische Restaurant ausgebucht ist, sagt Petra über das Steakrestaurant: 'Das wäre doch eine tolle Idee, oder nicht?'" }},
        { id: 40, transcriptSource: { type: 'text', value: "Hi! Die Leute von der Qualitätskontrolle waren gestern da und haben die neuen Maschinen getestet. Leider gibt es ein paar technische Probleme. Die Liste mit den Mängeln hängt am Schwarzen Brett. Wir müssen die Probleme schnell lösen. Es wäre gut, wenn die letzte Schicht mich informiert, was schon erledigt werden konnte. Falls es Probleme bei der Reparatur gibt, sollen sich die Kollegen sofort bei mir melden. Die Qualitätskontrolle wird schon bald wiederkommen, natürlich wie immer unangemeldet. Achtet bitte auch darauf, dass ihr die Schutzkleidung vorschriftsmäßig tragt." }, question: { id: 40, question: "Michael will, dass die Mitarbeiter", type: 'multiple_choice', options: [{id:'a', text:'alle Probleme bis morgen lösen.'}, {id:'b', text:'die Reparaturen zeitnah durchführen.'}, {id:'c', text:'sich melden, wenn die Qualitätskontrolle kommt.'}], solution: 'c', explanation: "Richtig ist (c). Im Transkript sagt Michael: 'Falls es Probleme bei der Reparatur gibt, sollen sich die Kollegen sofort bei mir melden.'" }}
    ]
};

const uebungstest1_horen_schreiben1: T.GeneratedHorenSchreiben1 = {
    transcriptSource: { type: 'text', value: "Guten Tag, Andreas Nowitzky mein Name, vom Altstadthotel. Sie haben bei uns für nächste Woche Montag unseren großen Konferenzraum „Atlantis“ gebucht und 20 Zimmer für Ihre Gäste, die übernachten wollen. Das geht alles so in Ordnung. Ich wollte nur noch darauf hinweisen, dass wir jetzt wieder eine Tiefgarage im Haus haben. Der Umbau ist abgeschlossen. Falls Sie Parkplätze für 12 Euro die Nacht reservieren möchten, können Sie das direkt telefonisch machen. Nochmal, mein Name ist Nowitzky. Das schreibt man wie folgt: N-O-W-I-T-Z-K-Y. Unsere Nummer ist die 0-30-990-93-11. Die Zimmer können am Montag ab 14 Uhr bezogen werden. Ach so, und sagen Sie uns bitte kurz Bescheid, ob alle Gäste Frühstück wünschen. Danke sehr." },
    grundFrage: { id: 41, question: "Grund für den Anruf", type: 'multiple_choice', options: [{id:'a', text:'Angebot'}, {id:'b', text:'Bestellung/Buchung'}, {id:'c', text:'Beschwerde'}], solution: 'a', explanation: "Richtig ist (a). Herr Nowitzky bietet optional Parkplätze an und fragt nach Frühstückswünschen, was einem zusätzlichen Angebot entspricht." },
    notizenLoesung: {
        name: "Andreas Nowitzky",
        telefon: "030-990-93-11",
        weitereInfos: "Tiefgarage wieder offen (12€/Nacht). Zimmerbezug Mo. ab 14 Uhr.",
        zuErledigen: "Klären, ob alle Gäste Frühstück wünschen."
    }
};

const uebungstest1_sprachbausteine1: T.GeneratedSprachbausteine1 = {
    emailSubject: "Meine Bewerbung vom 24.02.",
    emailBodyWithGaps: "bezugnehmend auf Ihr Stellenangebot unter der Nummer DA-501921 bei der Bundesagentur für Arbeit hatte ich mich am 24.07. bei Ihrem Unternehmen als Maschinenschlosser beworben. Den Eingang meiner Unterlagen hatte man mir auch __46__ bestätigt. __47__ sind fast fünf Wochen vergangen, doch leider habe ich __48__ heute noch keine Antwort von Ihnen erhalten. Es wäre sehr hilfreich, wenn Sie mir kurz mitteilen könnten, __49__ ich frühestens mit einer Antwort rechnen kann, da ich gerade noch von einem anderen Unternehmen auch ein interessantes Angebot erhalten habe. Eine Tätigkeit bei Ihnen würde mir jedoch mehr zusagen, allein schon __50__ der guten Erreichbarkeit des Arbeitsplatzes. __51__ möchte ich sicher sein, dass meine Bewerbung bei Ihnen nicht vergessen wurde. Über eine baldige Nachricht würde ich mich freuen.",
    words: [
        {id: 'a', word: 'AUFGRUND'}, {id: 'b', word: 'BIS'}, {id: 'c', word: 'DAHER'}, {id: 'd', word: 'DARÜBER'}, {id: 'e', word: 'OB'},
        {id: 'f', word: 'SEITDEM'}, {id: 'g', word: 'SOBALD'}, {id: 'h', word: 'SOFORT'}, {id: 'i', word: 'WANN'}, {id: 'j', word: 'ZWISCHEN'}
    ],
    solutions: { "46": "h", "47": "f", "48": "b", "49": "i", "50": "a", "51": "c" },
    explanations: {
        "46": "'sofort bestätigt' ist eine feste Kollokation für eine unmittelbare Bestätigung.",
        "47": "'Seitdem' leitet einen Nebensatz ein, der einen vergangenen Zeitpunkt angibt, seit dem etwas andauert.",
        "48": "'bis heute' bedeutet 'up to this day', was den Zeitraum bis zum jetzigen Moment beschreibt.",
        "49": "'wann' ist das richtige Fragewort für einen Zeitpunkt in der Zukunft.",
        "50": "'aufgrund' ist die richtige Präposition, um einen Grund anzugeben ('wegen der guten Erreichbarkeit').",
        "51": "'Daher' ist ein Konjunktionaladverb, das eine logische Konsequenz einleitet."
    }
};

const uebungstest1_sprachbausteine2: T.GeneratedSprachbausteine2 = {
    letterTitle: "Auftragserteilung",
    letterBodyWithGaps: "vielen Dank für das interessante Gespräch, bei dem Sie mir __52__ nochmals erläutert haben. Wir sind ein Heizungs- und Sanitärunternehmen und möchten unseren __53__ um Badmodernisierungen erweitern. Daher sind wir an einer __54__ mit Ihnen interessiert, denn Ihr umfangreiches Warensortiment im Bereich hochwertiger Bad-, Boden- und Wandfliesen hat uns überzeugt. Gemäß Ihrem Angebot vom 01.12. bitten wir um __55__ von:\n- 30 m² Wandfliese...\nDer Versand muss bis zum 15.12. erfolgen. Alle __56__ sind Nettopreise.\nWir bitten um eine kurze Auftragsbestätigung. Bei fristgerechter Abwicklung und einwandfreier Lieferung der Ware können Sie in Zukunft __57__ .",
    gapOptions: {
        "52": [{id: 'a', text: 'Ihre Angaben'}, {id: 'b', text: 'Ihr Angebot'}, {id: 'c', text: 'Ihre Antwort'}],
        "53": [{id: 'a', text: 'letzten Auftrag'}, {id: 'b', text: 'früheren Arbeitsnachweis'}, {id: 'c', text: 'aktuellen Leistungsbereich'}],
        "54": [{id: 'a', text: 'kurzfristigen Anlage'}, {id: 'b', text: 'langfristigen Zusammenarbeit'}, {id: 'c', text: 'vorübergehenden Tätigkeit'}],
        "55": [{id: 'a', text: 'angekündigte Rücknahme'}, {id: 'b', text: 'den umfangreichen Rückruf'}, {id: 'c', text: 'die versprochene Lieferung'}],
        "56": [{id: 'a', text: 'aufgeführten Kosten'}, {id: 'b', text: 'genannten Preise'}, {id: 'c', text: 'angegebenen Maße'}],
        "57": [{id: 'a', text: 'auf neue Lieferanten zählen'}, {id: 'b', text: 'mit weiteren Aufträgen rechnen'}, {id: 'c', text: 'von neuen Angeboten profitieren'}],
    },
    solutions: { "52": "b", "53": "c", "54": "b", "55": "c", "56": "b", "57": "b" },
    explanations: {
        "52": "Ein Angebot wird erläutert, nicht Angaben oder eine Antwort.",
        "53": "Der Bereich, in dem eine Firma tätig ist, ist der 'Leistungsbereich'.",
        "54": "Eine Geschäftsbeziehung, die lange dauern soll, ist eine 'langfristige Zusammenarbeit'.",
        "55": "Man bittet um die Lieferung der Ware, die im Angebot versprochen wurde.",
        "56": "Preise werden genannt, nicht Kosten oder Maße.",
        "57": "Wenn die Lieferung gut war, wird man auch in Zukunft Aufträge erteilen, also 'mit weiteren Aufträgen rechnen'."
    }
};

const uebungstest1_schreiben: T.GeneratedSchreiben = {
    themaA: {
        title: "Firmenhandy für alle",
        description: "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma sollen ein Firmenhandy bekommen, damit sie immer erreichbar sind - auch am Abend und an den Wochenenden. Privat dürfen sie das Handy auch nutzen."
    },
    themaB: {
        title: "Kleiderordnung",
        description: "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma sollen einheitliche Kleidung tragen. Die Reinigungskosten soll aber jeder privat übernehmen."
    }
};


export const MOCK_VARIANTS: T.TestVariant[] = [
    {
        id: 'variant-pdf-1',
        name: 'Übungstest 1 (from PDF)',
        sections: [
            { id: 'sec-pdf-1-1', sectionId: 'lesen1', title: 'Lesen Teil 1', content: uebungstest1_lesen1 },
            { id: 'sec-pdf-1-2', sectionId: 'lesen2', title: 'Lesen Teil 2', content: uebungstest1_lesen2 },
            { id: 'sec-pdf-1-3', sectionId: 'lesen3', title: 'Lesen Teil 3', content: uebungstest1_lesen3 },
            { id: 'sec-pdf-1-4', sectionId: 'lesen4', title: 'Lesen Teil 4', content: uebungstest1_lesen4 },
            { id: 'sec-pdf-1-5', sectionId: 'lesen_schreiben1', title: 'Lesen & Schreiben T1', content: uebungstest1_lesen_schreiben1 },
            { id: 'sec-pdf-1-6', sectionId: 'horen1', title: 'Hören Teil 1', content: uebungstest1_horen1 },
            { id: 'sec-pdf-1-7', sectionId: 'horen2', title: 'Hören Teil 2', content: uebungstest1_horen2 },
            { id: 'sec-pdf-1-8', sectionId: 'horen3', title: 'Hören Teil 3', content: uebungstest1_horen3 },
            { id: 'sec-pdf-1-9', sectionId: 'horen4', title: 'Hören Teil 4', content: uebungstest1_horen4 },
            { id: 'sec-pdf-1-10', sectionId: 'horen_schreiben1', title: 'Hören & Schreiben T1', content: uebungstest1_horen_schreiben1 },
            { id: 'sec-pdf-1-11', sectionId: 'sprachbausteine1', title: 'Sprachbausteine T1', content: uebungstest1_sprachbausteine1 },
            { id: 'sec-pdf-1-12', sectionId: 'sprachbausteine2', title: 'Sprachbausteine T2', content: uebungstest1_sprachbausteine2 },
            { id: 'sec-pdf-1-13', sectionId: 'schreiben', title: 'Schreiben', content: uebungstest1_schreiben },
        ]
    }
];