# Writes tools/DemoPhone/Sources/Localizable.xcstrings: python3 tools/DemoPhone/localize.py tools/DemoPhone/Sources/Localizable.xcstrings
import json, sys
L = ['de','fr','es','it','pt-BR','nl','ja','ko','zh-Hans','ru']
T = {
 "Lossless": ["Lossless","Sans perte","Sin pérdida","Lossless","Lossless","Lossless","ロスレス","무손실","无损","Lossless"],
 "Summary": ["Übersicht","Résumé","Resumen","Riepilogo","Resumo","Overzicht","概要","요약","摘要","Сводка"],
 "Focus": ["Fokus","Concentration","Concentración","Focus","Foco","Focus","集中","집중","专注","Фокус"],
 "Library": ["Bibliothek","Bibliothèque","Biblioteca","Libreria","Biblioteca","Bibliotheek","ライブラリ","보관함","资料库","Библиотека"],
 "Focus this week": ["Fokus diese Woche","Concentration cette semaine","Concentración esta semana","Focus questa settimana","Foco nesta semana","Focus deze week","今週の集中時間","이번 주 집중 시간","本周专注","Фокус за неделю"],
 "hours": ["Stunden","heures","horas","ore","horas","uur","時間","시간","小时","часа"],
 "↑ %@ from last week": ["↑ %@ ggü. Vorwoche","↑ %@ vs semaine dernière","↑ %@ más que la semana pasada","↑ %@ rispetto alla settimana scorsa","↑ %@ em relação à semana passada","↑ %@ meer dan vorige week","↑ 先週比 %@","↑ 지난주 대비 %@","↑ 较上周增长 %@","↑ %@ к прошлой неделе"],
 "Streak": ["Serie","Série","Racha","Serie","Sequência","Reeks","連続記録","연속 기록","连续","Серия"],
 "days": ["Tage","jours","días","giorni","dias","dagen","日","일","天","дней"],
 "Goal": ["Ziel","Objectif","Objetivo","Obiettivo","Meta","Doel","目標","목표","目标","Цель"],
 "Today": ["Heute","Aujourd’hui","Hoy","Oggi","Hoje","Vandaag","今日","오늘","今天","Сегодня"],
 "Design review": ["Design-Review","Revue de design","Revisión de diseño","Revisione design","Revisão de design","Designreview","デザインレビュー","디자인 리뷰","设计评审","Дизайн-ревью"],
 "Deep work": ["Fokusarbeit","Travail de fond","Trabajo profundo","Lavoro profondo","Trabalho focado","Diep werk","ディープワーク","딥 워크","深度工作","Глубокая работа"],
 "Reading": ["Lesen","Lecture","Lectura","Lettura","Leitura","Lezen","読書","독서","阅读","Чтение"],
 "Breaks": ["Pausen","Pauses","Descansos","Pause","Pausas","Pauzes","休憩","휴식","休息","Перерывы"],
 "Quiet hours": ["Ruhezeit","Heures calmes","Horas tranquilas","Ore di quiete","Horas de silêncio","Stille uren","静かな時間","방해 금지 시간","安静时段","Тихие часы"],
 "Inbox zero": ["Posteingang leeren","Boîte de réception","Bandeja vacía","Posta in arrivo","Caixa zerada","Inbox leeg","メール整理","받은 편지함 정리","清空收件箱","Разбор почты"],
 "Practice": ["Üben","Pratique","Práctica","Esercizio","Prática","Oefenen","練習","연습","练习","Практика"],
 "Chats": ["Chats","Discussions","Chats","Chat","Conversas","Chats","チャット","채팅","聊天","Чаты"],
 "Calls": ["Anrufe","Appels","Llamadas","Chiamate","Ligações","Gesprekken","通話","통화","通话","Звонки"],
 "People": ["Personen","Contacts","Personas","Persone","Pessoas","Personen","連絡先","사람","联系人","Люди"],
 "Settings": ["Einstellungen","Réglages","Ajustes","Impostazioni","Ajustes","Instellingen","設定","설정","设置","Настройки"],
 "Yesterday": ["Gestern","Hier","Ayer","Ieri","Ontem","Gisteren","昨日","어제","昨天","Вчера"],
 "Design Team": ["Designteam","Équipe design","Equipo de diseño","Team design","Equipe de design","Designteam","デザインチーム","디자인 팀","设计团队","Команда дизайна"],
 "Launch Room": ["Launch-Team","Salle de lancement","Sala de lanzamiento","Sala lancio","Sala de lançamento","Lanceerteam","ローンチ準備室","출시 준비방","发布小组","Запуск"],
 "Maya Chen": [None,None,None,None,None,None,"佐藤 美咲","김민지","陈美雅","Мария Соколова"],
 "Jonas Weber": [None,None,None,None,None,None,"山本 拓海","이도현","王浩然","Иван Петров"],
 "Priya Patel": [None,None,None,None,None,None,"伊藤 陽菜","박서연","李思琪","Анна Смирнова"],
 "Sam Okafor": [None,None,None,None,None,None,"中村 翔","최우진","张子轩","Дмитрий Орлов"],
 "Elena Rossi": [None,None,None,None,None,None,"小林 結衣","정유나","刘雨桐","Елена Козлова"],
 "Ship it! The new onboarding looks great on the iPhone 17 Pro 🎉": ["Ab damit! Das neue Onboarding sieht auf dem iPhone 17 Pro super aus 🎉","On publie ! Le nouvel accueil rend super bien sur l’iPhone 17 Pro 🎉","¡A publicar! La nueva bienvenida se ve genial en el iPhone 17 Pro 🎉","Pubblichiamo! Il nuovo onboarding è fantastico su iPhone 17 Pro 🎉","Pode lançar! O novo onboarding ficou ótimo no iPhone 17 Pro 🎉","Uitbrengen! De nieuwe onboarding ziet er top uit op de iPhone 17 Pro 🎉","リリースしよう！新しいオンボーディング、iPhone 17 Proでとてもきれい 🎉","출시하죠! 새 온보딩이 iPhone 17 Pro에서 정말 멋져요 🎉","可以发布了！新的引导页在 iPhone 17 Pro 上效果很棒 🎉","Выпускаем! Новый онбординг отлично смотрится на iPhone 17 Pro 🎉"],
 "Leo: Updated the store screenshots — have a look": ["Leo: Store-Screenshots aktualisiert – schau mal rein","Léo : captures de la boutique mises à jour, jette un œil","Leo: He actualizado las capturas de la tienda, échales un vistazo","Leo: Ho aggiornato gli screenshot dello store, dai un’occhiata","Leo: Atualizei as capturas da loja, dá uma olhada","Leo: Store-screenshots bijgewerkt, kijk even","蓮: ストアのスクリーンショットを更新しました。見てみてください","준호: 스토어 스크린샷을 업데이트했어요. 한번 봐 주세요","俊杰：商店截图已更新，看一下吧","Лев: Обновил скриншоты для магазина — посмотри"],
 "Can you record a quick demo for the keynote?": ["Kannst du eine kurze Demo für die Keynote aufnehmen?","Tu peux enregistrer une petite démo pour la keynote ?","¿Puedes grabar una demo rápida para la keynote?","Puoi registrare una breve demo per il keynote?","Você pode gravar uma demo rápida para o keynote?","Kun jij een korte demo opnemen voor de keynote?","基調講演用に短いデモを録画してもらえますか？","키노트용으로 짧은 데모를 녹화해 줄 수 있어요?","能帮忙录一段主题演讲用的简短演示吗？","Можешь записать короткое демо для презентации?"],
 "Build 42 is ready for testing.": ["Build 42 ist bereit zum Testen.","Le build 42 est prêt à être testé.","La build 42 está lista para probar.","La build 42 è pronta per il test.","A build 42 está pronta para testes.","Build 42 staat klaar om te testen.","ビルド42のテスト準備ができました。","빌드 42 테스트 준비 완료.","构建 42 已可测试。","Сборка 42 готова к тестированию."],
 "Ava: Press kit is ready — link inside": ["Ava: Das Pressekit ist fertig – Link anbei","Ava : le kit presse est prêt, lien à l’intérieur","Ava: El kit de prensa está listo, enlace dentro","Ava: Il press kit è pronto, link all’interno","Ava: O kit de imprensa está pronto, link aqui","Ava: De perskit is klaar, link erin","さくら: プレスキットができました。リンクはこちら","하은: 보도 자료 키트 준비됐어요. 링크 첨부","欣怡：新闻资料包准备好了，链接在里面","Ева: Пресс-кит готов — ссылка внутри"],
 "Thanks for the walkthrough, super helpful!": ["Danke für die Einführung, super hilfreich!","Merci pour la présentation, super utile !","¡Gracias por la explicación, muy útil!","Grazie per la spiegazione, utilissima!","Valeu pela explicação, ajudou muito!","Bedankt voor de uitleg, superhandig!","説明ありがとう、とても助かりました！","설명 고마워요, 정말 도움이 됐어요!","谢谢你的讲解，太有帮助了！","Спасибо за разбор, очень помогло!"],
 "Let’s sync on the iPad layout tomorrow": ["Lass uns morgen das iPad-Layout abstimmen","Faisons le point sur la mise en page iPad demain","Mañana repasamos el diseño para iPad","Domani allineiamoci sul layout per iPad","Vamos alinhar o layout do iPad amanhã","Laten we morgen het iPad-ontwerp bespreken","明日iPadのレイアウトについて話しましょう","내일 iPad 레이아웃 같이 맞춰봐요","明天一起对一下 iPad 的布局吧","Давай завтра обсудим макет для iPad"],
}
strings = {}
for key, values in T.items():
    assert len(values) == len(L), key
    locs = {l: {"stringUnit": {"state": "translated", "value": v}} for l, v in zip(L, values) if v}
    strings[key] = {"localizations": locs} if locs else {}
json.dump({"sourceLanguage": "en", "strings": strings, "version": "1.0"}, open(sys.argv[1], 'w'), ensure_ascii=False, indent=2)
