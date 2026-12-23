// Techno: textos do site nos 4 idiomas do Launcher (português, inglês, espanhol e chinês simplificado).
// Cada chave tem [pt, en, es, zh]. No HTML, data-i18n="chave" troca o conteúdo do elemento;
// no JS, I18N.t("chave", { variavel }) devolve o texto no idioma atual.
window.I18N = (() => {
  const LANGS = ["pt", "en", "es", "zh"];
  const NAMES = { pt: "Português", en: "English", es: "Español", zh: "中文（简体）" };
  const SHORT = { pt: "PT", en: "EN", es: "ES", zh: "中文" };
  const HTML_LANG = { pt: "pt-BR", en: "en", es: "es", zh: "zh-CN" };

  const D = {
    // ---------- página ----------
    "meta.title": ["Techno: o DJ do seu servidor no Discord", "Techno: the DJ for your Discord server", "Techno: el DJ de tu servidor de Discord", "Techno：你的 Discord 服务器 DJ"],
    "meta.desc": ["Bot de música para Discord que roda no seu PC. Grátis, código aberto, com comando de voz, crossfade e vários bots ao mesmo tempo.",
      "A Discord music bot that runs on your PC. Free and open source, with voice commands, crossfade and several bots at once.",
      "Bot de música para Discord que funciona en tu PC. Gratis y de código abierto, con comandos de voz, crossfade y varios bots a la vez.",
      "在你的电脑上运行的 Discord 音乐机器人。免费开源，支持语音命令、交叉淡入淡出，还能同时运行多个机器人。"],
    "lang.label": ["Idioma", "Language", "Idioma", "语言"],

    // ---------- navegação ----------
    "nav.acao": ["Em ação", "In action", "En acción", "实际效果"],
    "nav.cmds": ["Comandos", "Commands", "Comandos", "命令"],
    "nav.start": ["Começar", "Get started", "Empezar", "开始使用"],
    "nav.faq": ["Dúvidas", "FAQ", "Dudas", "常见问题"],

    // ---------- hero ----------
    "hero.pill": ["Grátis · Código aberto · Roda no seu PC", "Free · Open source · Runs on your PC", "Gratis · Código abierto · Funciona en tu PC", "免费 · 开源 · 在你的电脑上运行"],
    "hero.h1": ['O DJ do seu<br>servidor.<br><span class="grad">Solta o som.</span>', 'The DJ for<br>your server.<br><span class="grad">Drop the beat.</span>',
      'El DJ de tu<br>servidor.<br><span class="grad">Suelta el ritmo.</span>', '你服务器的<br>专属 DJ。<br><span class="grad">放音乐吧。</span>'],
    "hero.lead": ["Bot de música para o Discord. Sem mensalidade, sem premium, sem fila de bot lotado.",
      "A music bot for Discord. No subscription, no premium, no waiting on an overloaded bot.",
      "Bot de música para Discord. Sin suscripción, sin premium, sin esperar a un bot saturado.",
      "Discord 音乐机器人。无需订阅，没有付费版，也不用排队等拥挤的机器人。"],
    "hero.download": ["Baixar para Windows", "Download for Windows", "Descargar para Windows", "下载 Windows 版"],
    "hero.play": ["Soltar o som", "Play the beat", "Poner música", "播放音乐"],
    "hero.stop": ["Parar o som", "Stop the music", "Parar la música", "停止音乐"],
    "hero.hint": ["🎧 Aperte o play: a página inteira dança na batida.", "🎧 Hit play: the whole page dances to the beat.", "🎧 Dale al play: toda la página baila al ritmo.", "🎧 点击播放：整个页面都会跟着节拍舞动。"],
    "hero.hint_wait": ["🔊 Clique em qualquer lugar da página e a música entra.", "🔊 Click anywhere on the page and the music kicks in.", "🔊 Haz clic en cualquier parte de la página y empieza la música.", "🔊 点击页面任意位置，音乐就会响起。"],
    "hero.pill_wait": ["Clique em qualquer lugar para soltar o som", "Click anywhere to start the music", "Haz clic en cualquier parte para poner música", "点击任意位置播放音乐"],
    "orb.voice": ["🎙️ “DJ, toca…”", "🎙️ “DJ, play…”", "🎙️ “DJ, pon…”", "🎙️ “DJ, play…”"],

    // ---------- faixa rolante ----------
    "mq.links": ["🔗 Links", "🔗 Links", "🔗 Enlaces", "🔗 链接"],
    "mq.playlists": ["📃 Playlists", "📃 Playlists", "📃 Listas", "📃 歌单"],
    "mq.search": ["🔎 Busca por nome", "🔎 Search by name", "🔎 Búsqueda por nombre", "🔎 按名称搜索"],
    "mq.live": ["📡 Ao vivo", "📡 Live streams", "📡 En directo", "📡 直播"],

    // ---------- em ação ----------
    "acao.kicker": ["Em ação", "In action", "En acción", "实际效果"],
    "acao.h2": ['Não leia. <span class="grad">Clique.</span>', 'Don’t read. <span class="grad">Click.</span>', 'No leas. <span class="grad">Haz clic.</span>', '别光看，<span class="grad">点一点。</span>'],

    // 01 Launcher
    "ch1.title": ['Um painel de controle <span class="grad">de verdade.</span>', 'A <span class="grad">real</span> control panel.', 'Un panel de control <span class="grad">de verdad.</span>', '一个<span class="grad">真正的</span>控制面板。'],
    "ch1.sub": ["Nada de linha de comando. O Launcher liga os bots, testa tudo e mostra o que está acontecendo. Clique no menu.",
      "No command line. The Launcher starts the bots, tests everything and shows what’s going on. Click the menu.",
      "Nada de línea de comandos. El Launcher enciende los bots, lo prueba todo y te muestra lo que pasa. Haz clic en el menú.",
      "无需命令行。启动器负责启动机器人、检测一切，并显示正在发生的事。点击菜单试试。"],
    "ch1.hint": ["👆 Clique em <b>Iniciar</b> e passeie pelo menu. Ele também fica na bandeja do Windows, perto do relógio.",
      "👆 Click <b>Start</b> and explore the menu. It also lives in the Windows tray, next to the clock.",
      "👆 Haz clic en <b>Iniciar</b> y recorre el menú. También vive en la bandeja de Windows, junto al reloj.",
      "👆 点击<b>启动</b>，然后逛逛菜单。它也会待在 Windows 托盘里，就在时钟旁边。"],
    "lw.drag": ["↔ Arraste para o lado para ver a janela inteira", "↔ Swipe sideways to see the whole window", "↔ Desliza hacia el lado para ver la ventana entera", "↔ 左右滑动查看完整窗口"],
    "lw.nav.home": ["Início", "Home", "Inicio", "首页"],
    "lw.nav.bots": ["Bots", "Bots", "Bots", "机器人"],
    "lw.nav.conn": ["Conexões", "Connections", "Conexiones", "连接"],
    "lw.nav.settings": ["Configuração", "Settings", "Configuración", "设置"],
    "lw.nav.roles": ["Cargos", "Roles", "Roles", "身份组"],
    "lw.nav.downloads": ["Downloads", "Downloads", "Descargas", "下载"],
    "lw.nav.logs": ["Logs", "Logs", "Registros", "日志"],
    "lw.welcome": ["Bem-vindo ao", "Welcome to", "Bienvenido a", "欢迎使用"],
    "lw.home_sub": ["Gerencie seus bots de música do Discord de forma simples e rápida.", "Manage your Discord music bots quickly and easily.", "Gestiona tus bots de música de Discord de forma simple y rápida.", "简单快速地管理你的 Discord 音乐机器人。"],
    "lw.start": ["Iniciar", "Start", "Iniciar", "启动"],
    "lw.stop": ["Parar", "Stop", "Detener", "停止"],
    "lw.starting": ["Iniciando...", "Starting...", "Iniciando...", "正在启动..."],
    "lw.stopping": ["Parando...", "Stopping...", "Deteniendo...", "正在停止..."],
    "lw.ready": ["Pronto para iniciar", "Ready to start", "Listo para iniciar", "准备就绪"],
    "lw.online": ["Online", "Online", "En línea", "在线"],
    "lw.toast_online": ["✅ Bot online", "✅ Bot online", "✅ Bot en línea", "✅ 机器人已上线"],
    "lw.bots_title": ["Bots configurados", "Configured bots", "Bots configurados", "已配置的机器人"],
    "lw.count_one": ["1 bot cadastrado", "1 bot added", "1 bot registrado", "已添加 1 个机器人"],
    "lw.count_many": ["{n} bots cadastrados", "{n} bots added", "{n} bots registrados", "已添加 {n} 个机器人"],
    "lw.fixed": ["FIXO", "MAIN", "FIJO", "主"],
    "lw.server": ["Servidor", "Server", "Servidor", "服务器"],
    "lw.server_name": ["Servidor da Galera", "The Crew’s Server", "Servidor de la Pandilla", "伙伴们的服务器"],
    "lw.server_ok": ["Servidor Discord conectado", "Discord server connected", "Servidor de Discord conectado", "Discord 服务器已连接"],
    "lw.plats": ["Plataformas de música", "Music platforms", "Plataformas de música", "音乐平台"],
    "lw.bots_sub": ["O Bot 1 é o principal. Bots extras tocam em outros canais ao mesmo tempo.", "Bot 1 is the main one. Extra bots play in other channels at the same time.", "El Bot 1 es el principal. Los bots extra suenan en otros canales a la vez.", "机器人 1 是主机器人。额外的机器人可以同时在其他频道播放。"],
    "lw.server_id": ["ID do servidor", "Server ID", "ID del servidor", "服务器 ID"],
    "lw.tokens": ["Tokens dos bots", "Bot tokens", "Tokens de los bots", "机器人令牌"],
    "lw.add": ["＋ Adicionar Bot", "＋ Add Bot", "＋ Añadir bot", "＋ 添加机器人"],
    "lw.bot_main": ["Bot principal", "Main bot", "Bot principal", "主机器人"],
    "lw.bot_n": ["Bot {n}", "Bot {n}", "Bot {n}", "机器人 {n}"],
    "lw.added": ["🤖 {name} adicionado", "🤖 {name} added", "🤖 {name} añadido", "🤖 已添加 {name}"],
    "lw.limit": ["Nesta demonstração, até 5 bots (no Techno, até 20)", "Up to 5 bots in this demo (up to 20 in Techno)", "Hasta 5 bots en esta demo (hasta 20 en Techno)", "本演示最多 5 个机器人（Techno 中最多 20 个）"],
    "lw.conn_sub": ["Veja se cada bot está no servidor, em qual canal e quanta internet ele usa.", "See whether each bot is on the server, which channel it’s in and how much internet it uses.", "Mira si cada bot está en el servidor, en qué canal y cuánta internet usa.", "查看每个机器人是否在服务器中、在哪个频道，以及用了多少流量。"],
    "lw.th_bot": ["BOT", "BOT", "BOT", "机器人"],
    "lw.th_ch": ["CANAL", "CHANNEL", "CANAL", "频道"],
    "lw.th_net": ["INTERNET", "INTERNET", "INTERNET", "网络"],
    "lw.th_status": ["STATUS", "STATUS", "ESTADO", "状态"],
    "lw.total": ["Total transferido desde que iniciou:", "Total transferred since start:", "Total transferido desde el inicio:", "启动以来总传输量："],
    "ch.games": ["Jogatina", "Gaming", "Partida", "游戏"],
    "ch.study": ["Estudos", "Study", "Estudio", "学习"],
    "ch.karaoke": ["Karaokê", "Karaoke", "Karaoke", "卡拉OK"],
    "ch.lofi": ["Lo-fi 24h", "Lo-fi 24/7", "Lo-fi 24h", "Lo-fi 24 小时"],
    "lw.settings_sub": ["As alterações são salvas automaticamente.", "Changes are saved automatically.", "Los cambios se guardan automáticamente.", "更改会自动保存。"],
    "lw.lang": ["🌐 Idioma", "🌐 Language", "🌐 Idioma", "🌐 语言"],
    "lw.pc": ["💠 Verificar meu PC", "💠 Check my PC", "💠 Revisar mi PC", "💠 检测我的电脑"],
    "lw.pc_sub": ["Mede o PC e recomenda a configuração ideal", "Measures your PC and recommends the ideal setup", "Mide el PC y recomienda la configuración ideal", "检测电脑并推荐理想配置"],
    "lw.check": ["〰 Verificar", "〰 Check", "〰 Revisar", "〰 检测"],
    "lw.startup_h": ["INICIALIZAÇÃO", "STARTUP", "INICIO", "启动"],
    "lw.startup": ["Inicializar com o Windows", "Start with Windows", "Iniciar con Windows", "随 Windows 启动"],
    "lw.startup_sub": ["Liga o Techno com o Windows quando o Discord estiver aberto.", "Starts Techno with Windows when Discord is open.", "Enciende Techno con Windows cuando Discord esté abierto.", "Discord 打开时随 Windows 启动 Techno。"],
    "lw.resume": ["Continuar de onde parou", "Pick up where you left off", "Seguir donde lo dejaste", "从上次中断处继续"],
    "lw.resume_sub": ["Retoma automaticamente a música e a fila da última sessão.", "Automatically resumes the song and queue from your last session.", "Retoma automáticamente la canción y la cola de la última sesión.", "自动恢复上次会话的歌曲和队列。"],
    "lw.features_h": ["RECURSOS", "FEATURES", "FUNCIONES", "功能"],
    "lw.voice": ["🎙️ Comando de voz", "🎙️ Voice commands", "🎙️ Comandos de voz", "🎙️ 语音命令"],
    "lw.voice_sub": ["Fale com o bot no canal de voz.", "Talk to the bot in the voice channel.", "Habla con el bot en el canal de voz.", "在语音频道里和机器人说话。"],
    "lw.botvoice": ["🗣️ Voz do bot", "🗣️ Bot voice", "🗣️ Voz del bot", "🗣️ 机器人语音"],
    "lw.botvoice_sub": ["O bot responde falando.", "The bot answers out loud.", "El bot responde hablando.", "机器人会开口回答。"],
    "lw.gif": ["🎞️ GIF da música", "🎞️ Song GIF", "🎞️ GIF de la canción", "🎞️ 歌曲 GIF"],
    "lw.gif_sub": ["Um GIF que combina com a música no card.", "A GIF that matches the song on the card.", "Un GIF que combina con la canción en la tarjeta.", "在卡片上显示与歌曲相配的 GIF。"],
    "lw.saved": ["Configuração salva", "Settings saved", "Configuración guardada", "设置已保存"],
    "lw.perf_title": ["O que o seu PC aguenta?", "What can your PC handle?", "¿Qué aguanta tu PC?", "你的电脑能跑多少？"],
    "lw.perf_sub": ["Medimos o PC para recomendar a configuração que toca sem travar.", "We measure your PC to recommend a setup that plays without stuttering.", "Medimos tu PC para recomendar una configuración que suene sin cortes.", "我们检测电脑，推荐能流畅播放的配置。"],
    "lw.cpu": ["Processador", "Processor", "Procesador", "处理器"],
    "lw.ram": ["Memória RAM", "RAM", "Memoria RAM", "内存"],
    "lw.net": ["Internet", "Internet", "Internet", "网络"],
    "lw.cpu_d": ["8 núcleos · uso agora 6%", "8 cores · 6% in use now", "8 núcleos · uso actual 6%", "8 核 · 当前占用 6%"],
    "lw.ram_d": ["16 GB no total · 9 GB livres", "16 GB total · 9 GB free", "16 GB en total · 9 GB libres", "共 16 GB · 可用 9 GB"],
    "lw.net_d": ["O YouTube respondeu em 38 ms", "YouTube answered in 38 ms", "YouTube respondió en 38 ms", "YouTube 在 38 毫秒内响应"],
    "lw.measuring": ["Medindo o processador, a memória e a internet…", "Measuring processor, memory and internet…", "Midiendo el procesador, la memoria e internet…", "正在检测处理器、内存和网络…"],
    "lw.gauge_good": ["Bom", "Good", "Bueno", "良好"],
    "lw.verdict": ["✅ Seu PC está pronto para tudo no Techno: música, comando de voz e voz do bot.", "✅ Your PC is ready for everything in Techno: music, voice commands and bot voice.", "✅ Tu PC está listo para todo en Techno: música, comandos de voz y voz del bot.", "✅ 你的电脑可以畅玩 Techno 的全部功能：音乐、语音命令和机器人语音。"],
    "lw.roles_sub": ["Escolha o que cada cargo pode fazer com o bot. As mudanças valem na hora.", "Choose what each role can do with the bot. Changes apply instantly.", "Elige qué puede hacer cada rol con el bot. Los cambios se aplican al instante.", "选择每个身份组能对机器人做什么。更改立即生效。"],
    "role.todos": ["👥 Todos", "👥 Everyone", "👥 Todos", "👥 所有人"],
    "role.admin": ["👑 Administrador", "👑 Administrator", "👑 Administrador", "👑 管理员"],
    "role.mod": ["🛡️ Moderador", "🛡️ Moderator", "🛡️ Moderador", "🛡️ 版主"],
    "role.membro": ["🎵 Membro", "🎵 Member", "🎵 Miembro", "🎵 成员"],
    "role.block": ["🚫 Bloqueados", "🚫 Blocked", "🚫 Bloqueados", "🚫 已封禁"],
    "perm.sec_music": ["MÚSICA", "MUSIC", "MÚSICA", "音乐"],
    "perm.sec_queue": ["FILA", "QUEUE", "COLA", "队列"],
    "perm.sec_mod": ["MODERAÇÃO", "MODERATION", "MODERACIÓN", "管理"],
    "perm.play": ["Tocar música", "Play music", "Poner música", "播放音乐"],
    "perm.pause": ["Pausar", "Pause", "Pausar", "暂停"],
    "perm.skip": ["Pular", "Skip", "Saltar", "跳过"],
    "perm.back": ["Voltar", "Go back", "Volver", "上一首"],
    "perm.shuffle": ["Embaralhar", "Shuffle", "Mezclar", "随机播放"],
    "perm.remove": ["Remover", "Remove", "Quitar", "移除"],
    "perm.clear": ["Limpar a fila", "Clear the queue", "Vaciar la cola", "清空队列"],
    "perm.ban": ["Banir do bot", "Ban from the bot", "Vetar del bot", "禁止使用机器人"],
    "perm.allow": ["Permitido", "Allowed", "Permitido", "允许"],
    "perm.vote": ["Votação", "Vote", "Votación", "投票"],
    "perm.deny": ["Negado", "Denied", "Denegado", "禁止"],
    "perm.preview": ["Prévia no Discord: <b>{who} Ana</b> pulou para a próxima música", "Discord preview: <b>{who} Ana</b> skipped to the next song", "Vista previa en Discord: <b>{who} Ana</b> saltó a la siguiente canción", "Discord 预览：<b>{who} Ana</b> 跳到了下一首"],
    "perm.blocked_h": ["PESSOAS BLOQUEADAS", "BLOCKED PEOPLE", "PERSONAS BLOQUEADAS", "已封禁的人"],
    "perm.blocked_left": ["faltam 2 h · por /ban", "2 h left · by /ban", "quedan 2 h · por /ban", "剩余 2 小时 · 来自 /ban"],
    "perm.blocked_info": ["Quem está aqui não consegue usar o bot.", "People here can’t use the bot.", "Quien esté aquí no puede usar el bot.", "这里的人无法使用机器人。"],
    "perm.blocked_prev": ["No Discord, moderadores usam <b>/ban</b> e <b>/unban</b>.", "On Discord, moderators use <b>/ban</b> and <b>/unban</b>.", "En Discord, los moderadores usan <b>/ban</b> y <b>/unban</b>.", "在 Discord 中，版主使用 <b>/ban</b> 和 <b>/unban</b>。"],
    "perm.saved": ["Cargos salvos · vale na hora", "Roles saved · applies instantly", "Roles guardados · se aplica al instante", "身份组已保存 · 立即生效"],
    "lw.dl_sub": ["Recursos de voz rodam no seu PC: baixe uma vez e pronto.", "Voice features run on your PC: download once and you’re set.", "Las funciones de voz se ejecutan en tu PC: descárgalas una vez y listo.", "语音功能在你的电脑上运行：下载一次即可。"],
    "dl.voice": ["🎙️ Comando de voz", "🎙️ Voice commands", "🎙️ Comandos de voz", "🎙️ 语音命令"],
    "dl.botvoice": ["🗣️ Voz do bot", "🗣️ Bot voice", "🗣️ Voz del bot", "🗣️ 机器人语音"],
    "dl.names": ["🧠 Entender melhor nomes", "🧠 Better song name recognition", "🧠 Entender mejor los nombres", "🧠 更好地识别歌名"],
    "dl.speed": ["{s} MB/s · faltam {n} s", "{s} MB/s · {n} s left", "{s} MB/s · quedan {n} s", "{s} MB/s · 剩余 {n} 秒"],
    "dl.ready": ["✓ Pronto", "✓ Ready", "✓ Listo", "✓ 完成"],
    "dl.get": ["Baixar", "Download", "Descargar", "下载"],
    "log.all": ["Tudo", "All", "Todo", "全部"],
    "log.warn": ["Avisos", "Warnings", "Avisos", "警告"],
    "log.err": ["Erros", "Errors", "Errores", "错误"],
    "log.lines": [
      ["Bot 1 conectado como Techno", "Comandos sincronizados: 24", "Entrou no canal 🔊 Jogatina", "Tocando: Noite de Neon (3:48)", "Próxima pré-carregada 20 s antes do fade", "Crossfade de 5 s", "Spotify: convertendo playlist (42 músicas)", "Voz: “DJ, pula” → pular", "Tocando: Pista Infinita (3:21)", "Sessão salva (retomada)", "yt-dlp em dia", "Bot 2 tocando em 🔊 Estudos"],
      ["Bot 1 connected as Techno", "Commands synced: 24", "Joined channel 🔊 Gaming", "Playing: Noite de Neon (3:48)", "Next song preloaded 20 s before the fade", "5 s crossfade", "Spotify: converting playlist (42 songs)", "Voice: “DJ, skip” → skip", "Playing: Pista Infinita (3:21)", "Session saved (resume)", "yt-dlp up to date", "Bot 2 playing in 🔊 Study"],
      ["Bot 1 conectado como Techno", "Comandos sincronizados: 24", "Entró al canal 🔊 Partida", "Sonando: Noite de Neon (3:48)", "Siguiente precargada 20 s antes del fundido", "Crossfade de 5 s", "Spotify: convirtiendo lista (42 canciones)", "Voz: “DJ, salta” → saltar", "Sonando: Pista Infinita (3:21)", "Sesión guardada (reanudar)", "yt-dlp al día", "Bot 2 sonando en 🔊 Estudio"],
      ["机器人 1 已以 Techno 身份连接", "已同步命令：24", "已加入频道 🔊 游戏", "正在播放：Noite de Neon (3:48)", "在淡入淡出前 20 秒预加载下一首", "5 秒交叉淡入淡出", "Spotify：正在转换歌单（42 首）", "语音：“DJ, skip” → 跳过", "正在播放：Pista Infinita (3:21)", "会话已保存（可恢复）", "yt-dlp 已是最新", "机器人 2 正在 🔊 学习 播放"]],
    "log.info": ["INFO ", "INFO ", "INFO ", "信息 "],
    "log.warnTag": ["AVISO", "WARN ", "AVISO", "警告 "],

    // 02 Tocando agora
    "ch2.title": ['Tudo o que importa, <span class="grad">num card só.</span>', 'Everything that matters, <span class="grad">in one card.</span>', 'Todo lo que importa, <span class="grad">en una sola tarjeta.</span>', '重要的一切，<span class="grad">尽在一张卡片。</span>'],
    "ch2.sub": ["A mensagem “Tocando agora” é um controle remoto completo. Todos os botões do card funcionam.", "The “Now playing” message is a full remote control. Every button on the card works.", "El mensaje “Sonando ahora” es un control remoto completo. Todos los botones de la tarjeta funcionan.", "“正在播放”消息就是一个完整的遥控器。卡片上的每个按钮都能用。"],
    "ch2.as": ["Clicando como:", "Clicking as:", "Haciendo clic como:", "当前身份："],
    "ch2.admin": ["👑 Admin", "👑 Admin", "👑 Admin", "👑 管理员"],
    "ch2.member": ["🎵 Membro", "🎵 Member", "🎵 Miembro", "🎵 成员"],
    "ch2.c1": ["<b>🎞️ GIF que combina</b> com a música, buscado na hora", "<b>🎞️ A GIF that matches</b> the song, fetched on the spot", "<b>🎞️ Un GIF que combina</b> con la canción, buscado al momento", "<b>🎞️ 与歌曲相配的 GIF</b>，实时搜索"],
    "ch2.c2": ["<b>🏷️ Quem pediu</b>, com o emoji do cargo", "<b>🏷️ Who asked for it</b>, with their role emoji", "<b>🏷️ Quién la pidió</b>, con el emoji de su rol", "<b>🏷️ 点歌人</b>，附带身份组表情"],
    "ch2.c3": ["<b>📊 O estado do player</b> num relance", "<b>📊 The player status</b> at a glance", "<b>📊 El estado del reproductor</b> de un vistazo", "<b>📊 播放器状态</b>一目了然"],
    "ch2.c4": ["<b>🗳️ Votação:</b> como Membro, clique em ⏭️", "<b>🗳️ Voting:</b> as a Member, click ⏭️", "<b>🗳️ Votación:</b> como Miembro, haz clic en ⏭️", "<b>🗳️ 投票：</b>以成员身份点击 ⏭️"],
    "np.time": ["hoje às 21:42", "today at 9:42 PM", "hoy a las 21:42", "今天 21:42"],
    "np.playing": ["TOCANDO AGORA", "NOW PLAYING", "SONANDO AHORA", "正在播放"],
    "np.paused": ["PAUSADO", "PAUSED", "EN PAUSA", "已暂停"],
    "np.by": ["Pedido por:", "Requested by:", "Pedido por:", "点歌人："],
    "np.dur": ["⏱️ Duração", "⏱️ Duration", "⏱️ Duración", "⏱️ 时长"],
    "np.queue": ["📄 Na fila", "📄 In queue", "📄 En cola", "📄 队列中"],
    "np.vol": ["🔊 Volume", "🔊 Volume", "🔊 Volumen", "🔊 音量"],
    "np.loop": ["🔁 Repetição", "🔁 Repeat", "🔁 Repetición", "🔁 循环"],
    "np.xfade": ["⏳ Crossfade", "⏳ Crossfade", "⏳ Crossfade", "⏳ 交叉淡入淡出"],
    "np.auto": ["♾️ Autoplay", "♾️ Autoplay", "♾️ Autoplay", "♾️ 自动播放"],
    "np.songs_one": ["1 música", "1 song", "1 canción", "1 首"],
    "np.songs_many": ["{n} músicas", "{n} songs", "{n} canciones", "{n} 首"],
    "np.empty": ["Vazia", "Empty", "Vacía", "空"],
    "np.loop_off": ["Desligada", "Off", "Desactivada", "关闭"],
    "np.loop_track": ["Faixa atual", "Current track", "Pista actual", "单曲循环"],
    "np.loop_queue": ["Fila inteira", "Whole queue", "Cola entera", "列表循环"],
    "np.on": ["Ligado", "On", "Activado", "开启"],
    "np.off": ["Desligado", "Off", "Desactivado", "关闭"],
    "np.foot": ["⚙️ Techno Player • Sistema de Áudio Independente", "⚙️ Techno Player • Independent Audio System", "⚙️ Techno Player • Sistema de Audio Independiente", "⚙️ Techno Player • 独立音频系统"],
    "np.eph": ["Só você pode ver esta mensagem", "Only you can see this message", "Solo tú puedes ver este mensaje", "只有你能看到这条消息"],
    "np.r_start": ["⏮️ Do começo", "⏮️ From the start", "⏮️ Desde el principio", "⏮️ 从头开始"],
    "np.r_back": ["⏮️ Voltou para: <b>{song}</b>", "⏮️ Back to: <b>{song}</b>", "⏮️ Volvió a: <b>{song}</b>", "⏮️ 回到：<b>{song}</b>"],
    "np.r_pause": ["⏸️ Pausado", "⏸️ Paused", "⏸️ En pausa", "⏸️ 已暂停"],
    "np.r_resume": ["▶️ Continuando", "▶️ Resuming", "▶️ Continuando", "▶️ 继续播放"],
    "np.r_stop": ["⏹️ Parei e limpei a fila", "⏹️ Stopped and cleared the queue", "⏹️ Paré y vacié la cola", "⏹️ 已停止并清空队列"],
    "np.r_next": ["⏭️ Pulou para: <b>{song}</b>", "⏭️ Skipped to: <b>{song}</b>", "⏭️ Saltó a: <b>{song}</b>", "⏭️ 跳到：<b>{song}</b>"],
    "np.r_loop": ["🔁 Repetição: {mode}", "🔁 Repeat: {mode}", "🔁 Repetición: {mode}", "🔁 循环：{mode}"],
    "np.r_shuffle": ["🔀 Fila embaralhada", "🔀 Queue shuffled", "🔀 Cola mezclada", "🔀 队列已打乱"],
    "np.r_auto_on": ["♾️ Autoplay ligado: quando a fila acabar, toco parecidas", "♾️ Autoplay on: when the queue ends, I’ll play similar songs", "♾️ Autoplay activado: cuando acabe la cola, pondré parecidas", "♾️ 自动播放已开启：队列结束后我会播放相似的歌曲"],
    "np.r_auto_off": ["♾️ Autoplay desligado", "♾️ Autoplay off", "♾️ Autoplay desactivado", "♾️ 自动播放已关闭"],
    "np.r_queue": ["📄 Fila", "📄 Queue", "📄 Cola", "📄 队列"],
    "np.r_deny": ["🚫 Seu cargo (🎵 Membro) não pode fazer isso.", "🚫 Your role (🎵 Member) can’t do that.", "🚫 Tu rol (🎵 Miembro) no puede hacer eso.", "🚫 你的身份组（🎵 成员）无法执行此操作。"],
    "vote.busy": ["⏳ Você já tem uma votação aberta. Espere ela acabar.", "⏳ You already have an open vote. Wait for it to end.", "⏳ Ya tienes una votación abierta. Espera a que termine.", "⏳ 你已有一个进行中的投票，请等它结束。"],
    "vote.title": ["🗳️ Votação: {action}", "🗳️ Vote: {action}", "🗳️ Votación: {action}", "🗳️ 投票：{action}"],
    "vote.body": ["🎵 Você quer {action} <b>{song}</b>. Precisa de {need} de 4 no canal.", "🎵 You want to {action} <b>{song}</b>. Needs {need} of 4 in the channel.", "🎵 Quieres {action} <b>{song}</b>. Hacen falta {need} de 4 en el canal.", "🎵 你想{action}<b>{song}</b>。需要频道中 4 人里的 {need} 人同意。"],
    "vote.yes": ["✅ Sim", "✅ Yes", "✅ Sí", "✅ 同意"],
    "vote.no": ["❌ Não", "❌ No", "❌ No", "❌ 反对"],
    "vote.already": ["Você já votou Sim nesta votação.", "You already voted Yes on this one.", "Ya votaste Sí en esta votación.", "你已经在这次投票中投了同意。"],
    "vote.opener": ["Quem abre a votação já vota Sim 😉", "Whoever opens the vote already votes Yes 😉", "Quien abre la votación ya vota Sí 😉", "发起投票的人自动投同意 😉"],
    "vote.voted": ["✅ {who} votou Sim", "✅ {who} voted Yes", "✅ {who} votó Sí", "✅ {who} 投了同意"],
    "vote.ok": ["✅ Votação aprovada ({yes}/{need}).", "✅ Vote passed ({yes}/{need}).", "✅ Votación aprobada ({yes}/{need}).", "✅ 投票通过（{yes}/{need}）。"],
    "vote.skip": ["Pular", "Skip", "Saltar", "跳过"],
    "vote.back": ["Voltar", "Go back", "Volver", "返回"],
    "vote.shuffle": ["Embaralhar", "Shuffle", "Mezclar", "打乱"],
    "vote.skip_v": ["pular", "skip", "saltar", "跳过"],
    "vote.back_v": ["voltar", "go back to", "volver a", "回到"],
    "vote.shuffle_v": ["embaralhar a fila em", "shuffle the queue on", "mezclar la cola en", "打乱队列，当前为"],

    // 03 Comando de voz
    "ch3.title": ['Fala que <span class="grad">ele obedece.</span>', 'Say it and <span class="grad">it obeys.</span>', 'Dilo y <span class="grad">te obedece.</span>', '你一开口，<span class="grad">它就照做。</span>'],
    "ch3.sub": ["Diga “DJ” e o comando, no meio do jogo. O bot entende, faz e responde falando, com a música abaixando enquanto ele fala.",
      "Say “DJ” and the command, right in the middle of a game. The bot understands, does it and answers out loud, lowering the music while it speaks.",
      "Di “DJ” y el comando, en mitad de la partida. El bot entiende, lo hace y responde hablando, bajando la música mientras habla.",
      "游戏中说“DJ”加命令即可。机器人会听懂、执行并开口回答，说话时音乐会自动调低。"],
    "ch3.lock": ["🔒 Tudo roda no seu PC. Nada é gravado nem enviado. Entende português, inglês e espanhol.",
      "🔒 Everything runs on your PC. Nothing is recorded or sent anywhere. Understands Portuguese, English and Spanish.",
      "🔒 Todo funciona en tu PC. Nada se graba ni se envía. Entiende portugués, inglés y español.",
      "🔒 一切都在你的电脑上运行，不会录音也不会上传。支持葡萄牙语、英语和西班牙语，中文界面下请用英语说命令。"],
    "vs.you": ["Você", "You", "Tú", "你"],
    "vs.youInitial": ["V", "Y", "T", "你"],
    "vs.pick": ["Escolha uma frase ao lado", "Pick a phrase", "Elige una frase", "选一句话试试"],
    "vs.listen": ["Ouvindo", "Listening", "Escuchando", "聆听"],
    "vs.listen_s": ["Vosk, leve", "Vosk, lightweight", "Vosk, ligero", "Vosk，轻量"],
    "vs.understand": ["Entendendo", "Understanding", "Entendiendo", "理解"],
    "vs.doing": ["Fazendo", "Doing it", "Haciendo", "执行"],
    "vs.doing_s": ["no Discord", "on Discord", "en Discord", "在 Discord 中"],
    "vs.reply": ["Respondendo", "Answering", "Respondiendo", "回答"],
    "vs.reply_s": ["Voz do bot", "Bot voice", "Voz del bot", "机器人语音"],
    "vs.music": ["🎵 Música", "🎵 Music", "🎵 Música", "🎵 音乐"],
    "vs.botvoice": ["🤖 Voz do bot", "🤖 Bot voice", "🤖 Voz del bot", "🤖 机器人语音"],
    // frases: [o que a pessoa fala, o que o bot faz]; em chinês o comando de voz é falado em inglês (como no bot)
    "vs.phrases": [
      [["DJ, toca algo animado", "🎶 Tocando agora: <b>Pista Infinita</b>"], ["DJ, pausa", "⏸️ Pausado"], ["DJ, pula", "⏭️ Próxima: <b>Luz da Cidade</b>"], ["DJ, aumenta", "🔊 Volume em 90%"], ["DJ, busca lo-fi", "🔎 Achei 5. Qual você quer?"], ["opção 2", "✅ <b>{pick}</b> foi para a fila"], ["DJ, não é essa", "🔄 Trocada pela próxima da busca"], ["DJ, repete a fila", "🔁 Repetindo a fila inteira"]],
      [["DJ, play something upbeat", "🎶 Now playing: <b>Pista Infinita</b>"], ["DJ, pause", "⏸️ Paused"], ["DJ, skip", "⏭️ Next: <b>Luz da Cidade</b>"], ["DJ, turn it up", "🔊 Volume at 90%"], ["DJ, search lo-fi", "🔎 Found 5. Which one?"], ["option 2", "✅ <b>{pick}</b> added to the queue"], ["DJ, not that one", "🔄 Swapped for the next search result"], ["DJ, repeat the queue", "🔁 Repeating the whole queue"]],
      [["DJ, pon algo animado", "🎶 Sonando ahora: <b>Pista Infinita</b>"], ["DJ, pausa", "⏸️ En pausa"], ["DJ, salta", "⏭️ Siguiente: <b>Luz da Cidade</b>"], ["DJ, sube el volumen", "🔊 Volumen al 90%"], ["DJ, busca lo-fi", "🔎 Encontré 5. ¿Cuál quieres?"], ["opción 2", "✅ <b>{pick}</b> añadida a la cola"], ["DJ, esa no es", "🔄 Cambiada por la siguiente de la búsqueda"], ["DJ, repite la cola", "🔁 Repitiendo la cola entera"]],
      [["DJ, play something upbeat", "🎶 正在播放：<b>Pista Infinita</b>"], ["DJ, pause", "⏸️ 已暂停"], ["DJ, skip", "⏭️ 下一首：<b>Luz da Cidade</b>"], ["DJ, turn it up", "🔊 音量 90%"], ["DJ, search lo-fi", "🔎 找到 5 首，你要哪一首？"], ["option 2", "✅ <b>{pick}</b> 已加入队列"], ["DJ, not that one", "🔄 已换成下一个搜索结果"], ["DJ, repeat the queue", "🔁 正在循环整个队列"]]],
    "vs.results": [
      ["Lo-Fi Beats 24h", "Lo-Fi para estudar", "Chuva e Lo-Fi", "Lo-Fi Jazz Café", "Noite Lo-Fi"],
      ["Lo-Fi Beats 24h", "Lo-Fi to Study To", "Rain and Lo-Fi", "Lo-Fi Jazz Café", "Lo-Fi Night"],
      ["Lo-Fi Beats 24h", "Lo-Fi para estudiar", "Lluvia y Lo-Fi", "Lo-Fi Jazz Café", "Noche Lo-Fi"],
      ["Lo-Fi Beats 24h", "学习用 Lo-Fi", "雨声与 Lo-Fi", "Lo-Fi 爵士咖啡馆", "Lo-Fi 之夜"]],

    // detalhes
    "det.title": ['E os detalhes que <span class="grad">fazem diferença.</span>', 'And the details that <span class="grad">make a difference.</span>', 'Y los detalles que <span class="grad">marcan la diferencia.</span>', '还有那些<span class="grad">贴心的细节。</span>'],
    "det.xfade": ["Crossfade", "Crossfade", "Crossfade", "交叉淡入淡出"],
    "det.hardcut": ["corte seco", "hard cut", "corte seco", "直接切换"],
    "det.cur": ["Música atual", "Current song", "Canción actual", "当前歌曲"],
    "det.next": ["Próxima", "Next", "Siguiente", "下一首"],
    "det.resume": ["Continua de onde parou", "Picks up where it left off", "Sigue donde lo dejó", "从中断处继续"],
    "det.pcoff": ["💤 PC desligado", "💤 PC turned off", "💤 PC apagado", "💤 电脑已关机"],
    "det.back_at": ["↺ Voltou em {t}, com a fila inteira", "↺ Back at {t}, with the whole queue", "↺ Volvió en {t}, con toda la cola", "↺ 从 {t} 继续，队列完整保留"],
    "det.off": ["Desligar o PC", "Turn off PC", "Apagar el PC", "关闭电脑"],
    "det.on": ["Ligar o PC", "Turn on PC", "Encender el PC", "打开电脑"],
    "det.booting": ["Ligando…", "Starting up…", "Encendiendo…", "正在开机…"],
    "det.bots": ["Vários bots, vários canais", "Many bots, many channels", "Varios bots, varios canales", "多个机器人，多个频道"],
    "det.addbot": ["＋ Adicionar bot", "＋ Add bot", "＋ Añadir bot", "＋ 添加机器人"],
    "det.more": ["…e quantos mais você quiser", "…and as many more as you want", "…y todos los que quieras", "……想加多少就加多少"],
    "det.share": ["Passa para um amigo", "Share with a friend", "Pásalo a un amigo", "分享给朋友"],
    "det.share_txt": ["Um código com o servidor e os bots. O amigo cola no Launcher dele e pronto.", "One code with the server and the bots. Your friend pastes it into their Launcher and that’s it.", "Un código con el servidor y los bots. Tu amigo lo pega en su Launcher y listo.", "一段包含服务器和机器人的代码。朋友粘贴到自己的启动器里就行。"],
    "det.copy": ["📋 Copiar configuração", "📋 Copy settings", "📋 Copiar configuración", "📋 复制配置"],
    "det.copied": ["✅ Código copiado (3 bots)", "✅ Code copied (3 bots)", "✅ Código copiado (3 bots)", "✅ 代码已复制（3 个机器人）"],
    "det.heal": ["Se cuida sozinho", "Takes care of itself", "Se cuida solo", "自我维护"],
    "det.heal1": ["⚠️ O YouTube mudou algo", "⚠️ YouTube changed something", "⚠️ YouTube cambió algo", "⚠️ YouTube 有变动"],
    "det.heal2": ["🔄 Atualizando o yt-dlp", "🔄 Updating yt-dlp", "🔄 Actualizando yt-dlp", "🔄 正在更新 yt-dlp"],
    "det.heal3": ["♻️ Reiniciando sem ninguém tocando", "♻️ Restarting while nothing is playing", "♻️ Reiniciando cuando nadie escucha", "♻️ 趁没人播放时重启"],
    "det.heal4": ["✅ Tocando de novo", "✅ Playing again", "✅ Sonando de nuevo", "✅ 恢复播放"],
    "det.langs": ["4 idiomas", "4 languages", "4 idiomas", "4 种语言"],

    // comandos
    "cmd.kicker": ["Comandos", "Commands", "Comandos", "命令"],
    "cmd.h2": ['Digite <span class="grad">/</span> e pronto', 'Type <span class="grad">/</span> and go', 'Escribe <span class="grad">/</span> y listo', '输入 <span class="grad">/</span> 即可'],
    "cmd.someone": ["@alguém", "@someone", "@alguien", "@某人"],
    "cmd.r": [
      ["🎶 Tocando agora: <b>Noite de Neon</b>", "⏭️ Pulou e já está tocando: <b>Maré Alta</b>", "⏸️ Pausado", "▶️ Continuando de onde parou", "⏭️ Próxima: <b>Luz da Cidade</b>", "⏮️ Voltou para: <b>Noite de Neon</b>", "⏩ Foi para 2:30", "📋 12 músicas na fila, 48 minutos no total", "🎶 <b>Pista Infinita</b>: 1:12 de 3:21", "🔀 Fila embaralhada", "🗑️ Tirou da fila: <b>Batida do Norte</b>", "🧹 Fila limpa", "🔊 Volume em 80%", "🔁 Repetindo a fila", "♾️ Autoplay ligado: quando a fila acabar, toco parecidas", "🎚️ Crossfade de 5 segundos", "⏹️ Parei e limpei a fila", "👋 Saí do canal de voz", "🚫 Essa pessoa não pode mais usar o bot", "📖 Mandei a lista de comandos", "🎙️ O que você pode falar no comando de voz"],
      ["🎶 Now playing: <b>Noite de Neon</b>", "⏭️ Skipped, now playing: <b>Maré Alta</b>", "⏸️ Paused", "▶️ Resuming where it stopped", "⏭️ Next: <b>Luz da Cidade</b>", "⏮️ Back to: <b>Noite de Neon</b>", "⏩ Jumped to 2:30", "📋 12 songs in the queue, 48 minutes total", "🎶 <b>Pista Infinita</b>: 1:12 of 3:21", "🔀 Queue shuffled", "🗑️ Removed from the queue: <b>Batida do Norte</b>", "🧹 Queue cleared", "🔊 Volume at 80%", "🔁 Repeating the queue", "♾️ Autoplay on: when the queue ends, I’ll play similar songs", "🎚️ 5-second crossfade", "⏹️ Stopped and cleared the queue", "👋 Left the voice channel", "🚫 That person can no longer use the bot", "📖 Sent the command list", "🎙️ What you can say with voice commands"],
      ["🎶 Sonando ahora: <b>Noite de Neon</b>", "⏭️ Saltó y ya suena: <b>Maré Alta</b>", "⏸️ En pausa", "▶️ Continuando donde se quedó", "⏭️ Siguiente: <b>Luz da Cidade</b>", "⏮️ Volvió a: <b>Noite de Neon</b>", "⏩ Fue a 2:30", "📋 12 canciones en la cola, 48 minutos en total", "🎶 <b>Pista Infinita</b>: 1:12 de 3:21", "🔀 Cola mezclada", "🗑️ Quitada de la cola: <b>Batida do Norte</b>", "🧹 Cola vaciada", "🔊 Volumen al 80%", "🔁 Repitiendo la cola", "♾️ Autoplay activado: cuando acabe la cola, pondré parecidas", "🎚️ Crossfade de 5 segundos", "⏹️ Paré y vacié la cola", "👋 Salí del canal de voz", "🚫 Esa persona ya no puede usar el bot", "📖 Envié la lista de comandos", "🎙️ Lo que puedes decir con los comandos de voz"],
      ["🎶 正在播放：<b>Noite de Neon</b>", "⏭️ 已跳过，正在播放：<b>Maré Alta</b>", "⏸️ 已暂停", "▶️ 从暂停处继续", "⏭️ 下一首：<b>Luz da Cidade</b>", "⏮️ 回到：<b>Noite de Neon</b>", "⏩ 已跳到 2:30", "📋 队列中有 12 首歌，共 48 分钟", "🎶 <b>Pista Infinita</b>：1:12 / 3:21", "🔀 队列已打乱", "🗑️ 已从队列移除：<b>Batida do Norte</b>", "🧹 队列已清空", "🔊 音量 80%", "🔁 正在循环队列", "♾️ 自动播放已开启：队列结束后我会播放相似的歌曲", "🎚️ 5 秒交叉淡入淡出", "⏹️ 已停止并清空队列", "👋 已离开语音频道", "🚫 此人无法再使用机器人", "📖 已发送命令列表", "🎙️ 语音命令可以说什么"]],

    // começar
    "start.kicker": ["Começar", "Get started", "Empezar", "开始使用"],
    "start.h2": ['No ar em <span class="grad">3 passos</span>', 'Live in <span class="grad">3 steps</span>', 'En marcha en <span class="grad">3 pasos</span>', '<span class="grad">3 步</span>即可上线'],
    "start.s1": ["Baixe", "Download", "Descarga", "下载"],
    "start.s1p": ["Instalador para Windows, sem pedir administrador.", "Windows installer, no admin rights needed.", "Instalador para Windows, sin pedir administrador.", "Windows 安装程序，无需管理员权限。"],
    "start.s2": ["Crie o bot", "Create the bot", "Crea el bot", "创建机器人"],
    "start.s2p": ["O Launcher ensina cada clique, com ilustrações.", "The Launcher walks you through every click, with illustrations.", "El Launcher te enseña cada clic, con ilustraciones.", "启动器配有插图，手把手教你每一步。"],
    "start.s3": ["Iniciar", "Start", "Inicia", "启动"],
    "start.s3p": ["Cole o token, aperte Iniciar e use <code>/play</code>.", "Paste the token, press Start and use <code>/play</code>.", "Pega el token, pulsa Iniciar y usa <code>/play</code>.", "粘贴令牌，点击启动，然后使用 <code>/play</code>。"],

    // dúvidas
    "faq.kicker": ["Dúvidas", "FAQ", "Dudas", "常见问题"],
    "faq.h2": ["Rapidinho", "Quick answers", "En corto", "快速解答"],
    "faq.q1": ["É grátis mesmo?", "Is it really free?", "¿De verdad es gratis?", "真的免费吗？"],
    "faq.a1": ["Sim. Código aberto (licença MIT), sem plano pago. Roda no seu PC, então não há servidor para pagar.", "Yes. Open source (MIT license), no paid plan. It runs on your PC, so there’s no server to pay for.", "Sí. Código abierto (licencia MIT), sin plan de pago. Funciona en tu PC, así que no hay servidor que pagar.", "是的。开源（MIT 许可证），没有付费版。它在你的电脑上运行，所以不需要付服务器费用。"],
    "faq.q2": ["Preciso deixar o PC ligado?", "Do I need to keep my PC on?", "¿Tengo que dejar el PC encendido?", "需要让电脑一直开着吗？"],
    "faq.a2": ["Sim, o bot funciona enquanto o Techno estiver aberto. Dá para ele ligar sozinho com o Windows.", "Yes, the bot works while Techno is open. It can start on its own with Windows.", "Sí, el bot funciona mientras Techno esté abierto. Puede encenderse solo con Windows.", "是的，Techno 打开时机器人才能工作。它可以随 Windows 自动启动。"],
    "faq.q3": ["O Windows mostrou um aviso ao instalar", "Windows showed a warning during install", "Windows mostró un aviso al instalar", "安装时 Windows 弹出了警告"],
    "faq.a3": ["O instalador não tem assinatura digital paga. Clique em <b>Mais informações → Executar assim mesmo</b>. O código está todo no GitHub.", "The installer doesn’t have a paid digital signature. Click <b>More info → Run anyway</b>. All the code is on GitHub.", "El instalador no tiene firma digital de pago. Haz clic en <b>Más información → Ejecutar de todas formas</b>. Todo el código está en GitHub.", "安装程序没有付费的数字签名。点击<b>更多信息 → 仍要运行</b>即可。全部代码都在 GitHub 上。"],
    "faq.q4": ["Funciona no Mac ou no Linux?", "Does it work on Mac or Linux?", "¿Funciona en Mac o Linux?", "支持 Mac 或 Linux 吗？"],
    "faq.a4": ["Por enquanto, só no Windows.", "For now, Windows only.", "Por ahora, solo en Windows.", "目前仅支持 Windows。"],

    // final e rodapé
    "final.h2": ["Bora colocar música<br>no servidor?", "Ready to bring music<br>to your server?", "¿Ponemos música<br>en el servidor?", "给服务器<br>来点音乐吧？"],
    "final.code": ["Ver o código", "See the code", "Ver el código", "查看代码"],
    "foot.txt": ["Código aberto sob a licença MIT. Não é afiliado ao Discord.", "Open source under the MIT license. Not affiliated with Discord.", "Código abierto bajo la licencia MIT. No está afiliado a Discord.", "基于 MIT 许可证开源。与 Discord 无关联。"],
    "foot.releases": ["Releases", "Releases", "Versiones", "版本发布"],
    "foot.issues": ["Relatar problema", "Report an issue", "Reportar un problema", "报告问题"],
  };

  const saved = (() => { try { return localStorage.getItem("techno-lang"); } catch (_) { return null; } })();
  const nav = (navigator.language || "pt").slice(0, 2).toLowerCase();
  const asked = new URLSearchParams(location.search).get("lang"); // link direto: ?lang=en
  let lang = LANGS.includes(asked) ? asked : LANGS.includes(saved) ? saved : LANGS.includes(nav) ? nav : "pt";
  const listeners = new Set();

  function raw(key) {
    const v = D[key];
    if (!v) { console.warn("i18n: falta a chave", key); return key; }
    return v[LANGS.indexOf(lang)] ?? v[0];
  }
  function t(key, vars) {
    let s = raw(key);
    if (typeof s === "string" && vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }
  function apply(root = document) {
    root.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
    root.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.documentElement.lang = HTML_LANG[lang];
    document.title = t("meta.title");
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = t("meta.desc");
  }
  function set(l) {
    if (!LANGS.includes(l) || l === lang) return;
    lang = l;
    try { localStorage.setItem("techno-lang", l); } catch (_) {}
    apply();
    listeners.forEach(fn => fn(lang));
  }

  return { t, apply, set, LANGS, NAMES, SHORT, get lang() { return lang; }, onChange: fn => listeners.add(fn) };
})();
