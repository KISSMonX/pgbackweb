const zhCN = {
  Language: "语言",
  Theme: "主题",
  System: "跟随系统",
  Light: "浅色",
  Dark: "深色",
  Summary: "概览",
  Databases: "数据库",
  Destinations: "存储目标",
  "S3 Destinations": "S3 存储目标",
  "Backup tasks": "备份任务",
  Executions: "执行记录",
  Restorations: "恢复记录",
  Webhooks: "Webhook",
  Profile: "个人资料",
  About: "关于",
  "About PG Back Web": "关于 PG Back Web",
  "Join the community": "加入社区",
  "Log out": "退出登录",
  "Update available": "有可用更新",
  "Health status": "健康状态",
  "Support the project": "支持本项目",
  Star: "收藏",

  Login: "登录",
  "Create first user": "创建首个用户",
  "Create user and continue": "创建用户并继续",
  "Full name": "姓名",
  Email: "邮箱",
  Password: "密码",
  "Confirm password": "确认密码",
  "John Doe": "张三",
  "Login failed": "登录失败",
  "User created successfully": "用户创建成功",
  "Internal server error": "服务器内部错误",

  Name: "名称",
  Version: "版本",
  "Connection string": "连接字符串",
  "Created at": "创建时间",
  "Add database": "添加数据库",
  "Edit database": "编辑数据库",
  "Delete database": "删除数据库",
  "My database": "我的数据库",
  "Select a version": "选择版本",
  "A name to easily identify the database": "用于识别数据库的名称",
  "The version of the database": "数据库版本",
  "It should be a valid PostgreSQL connection string including the database name. It will be stored securely using PGP encryption.":
    "应为包含数据库名称的有效 PostgreSQL 连接字符串；系统将使用 PGP 加密安全存储。",
  "No databases found": "未找到数据库",
  "Wait for the first database to appear here": "添加数据库后，它将显示在这里",
  "Database updated": "数据库已更新",

  "Add destination": "添加存储目标",
  "Edit destination": "编辑存储目标",
  "Delete destination": "删除存储目标",
  "My destination": "我的存储目标",
  "Bucket name": "存储桶名称",
  Endpoint: "服务端点",
  Region: "区域",
  "Access key": "访问密钥",
  "Secret key": "密钥",
  "A name to easily identify the destination": "用于识别存储目标的名称",
  "It will be stored securely using PGP encryption.":
    "系统将使用 PGP 加密安全存储。",
  "No destinations found": "未找到存储目标",
  "Wait for the first destination to appear here":
    "添加存储目标后，它将显示在这里",
  "Destination updated": "存储目标已更新",
  "Here you can manage your S3 destinations. You can skip creating a S3 destination if you want to use the local storage for your backups.":
    "你可以在这里管理 S3 存储目标。如果备份使用本地存储，可以跳过创建 S3 存储目标。",

  Database: "数据库",
  Destination: "存储目标",
  Schedule: "计划",
  Retention: "保留策略",
  "Create backup task": "创建备份任务",
  "Edit backup task": "编辑备份任务",
  "Delete backup task": "删除备份任务",
  "Duplicate backup task": "复制备份任务",
  "Run backup now": "立即运行备份",
  "My backup": "我的备份",
  "Select a database": "选择数据库",
  "Local backup": "本地备份",
  "Select a destination": "选择存储目标",
  "Cron expression": "Cron 表达式",
  "The cron expression to schedule the backup": "用于安排备份的 Cron 表达式",
  "Time zone": "时区",
  "Select a time zone": "选择时区",
  "Destination directory": "目标目录",
  "Relative to the base directory of the destination":
    "相对于存储目标的基础目录",
  "Retention days": "保留天数",
  "Activate backup": "启用备份",
  Options: "选项",
  "Backup options": "备份选项",
  "No backups found": "未找到备份任务",
  "Wait for the first backup to appear here": "创建备份任务后，它将显示在这里",
  "Backup task updated": "备份任务已更新",
  "Backup started, check the backup executions for more details":
    "备份已开始，请在执行记录中查看详情",
  "Local backups": "本地备份",
  "Remote backups": "远程备份",
  "Local backups are stored in the server where PG Back Web is running. They are stored under /backups directory so you can mount a docker volume to this directory to persist the backups in any way you want.":
    "本地备份存储在运行 PG Back Web 的服务器上，文件位于 /backups 目录。你可以将 Docker 卷挂载到该目录，以所需方式持久化备份。",
  "Remote backups are stored in a destination. A destination is a remote S3 compatible storage. With this option you don't need to worry about creating and managing docker volumes.":
    "远程备份存储在兼容 S3 的远程存储目标中。使用此选项无需创建和管理 Docker 卷。",
  "A cron expression is a string used to define a schedule for running tasks in Unix-like operating systems. It consists of five fields representing the minute, hour, day of the month, month, and day of the week. Cron expressions enable precise scheduling of periodic tasks.":
    "Cron 表达式是在类 Unix 系统中定义任务运行计划的字符串，由分钟、小时、日、月和星期五个字段组成，可用于精确安排周期任务。",
  "Learn more": "了解更多",
  "Examples & common expressions": "示例和常用表达式",
  "This is the time zone in which the cron expression will be evaluated.":
    "Cron 表达式将按此时区计算。",
  "Backup filenames will always use the server timezone (currently":
    "备份文件名始终使用服务器时区（当前为",
  "Learn more in project README": "在项目 README 中了解更多",
  "The destination directory is the directory where the backups will be stored. This directory is relative to the base directory of the destination. It should start with a slash, should not contain any spaces, and should not end with a slash.":
    "目标目录用于存储备份，其路径相对于存储目标的基础目录。路径应以斜杠开头，不能包含空格，也不能以斜杠结尾。",
  "For local backups, the base directory is /backups. So, the backup files will be stored in:":
    "本地备份的基础目录为 /backups，因此备份文件将存储在：",
  "For remote backups, the base directory is the root of the bucket. So, the backup files will be stored in:":
    "远程备份的基础目录为存储桶根目录，因此备份文件将存储在：",
  "Retention days specifies the number of days to keep backup files before they are automatically deleted. This ensures that old backups are removed to save storage space. The retention period is evaluated by execution.":
    "保留天数指定备份文件在自动删除前保留的天数，从而清理旧备份并节省存储空间；保留期限按每次执行计算。",
  "If you set the retention days to 0, the backups will never be deleted.":
    "将保留天数设为 0 时，备份永不自动删除。",
  "This software uses the battle tested pg_dump utility to create backups. It makes consistent backups even if the database is being used concurrently.":
    "本软件使用久经考验的 pg_dump 工具创建备份，即使数据库正在被并发使用，也能生成一致的备份。",
  "These are options that will be passed to the pg_dump utility. By default, PG Back Web does not pass any options so the backups are full backups.":
    "这些选项将传给 pg_dump。默认情况下 PG Back Web 不传递任何选项，因此创建的是完整备份。",
  "Learn more in pg_dump documentation": "在 pg_dump 文档中了解更多",

  Status: "状态",
  Backup: "备份",
  "Started at": "开始时间",
  "Started At": "开始时间",
  "Finished at": "完成时间",
  "Finished At": "完成时间",
  Duration: "耗时",
  "File size": "文件大小",
  Message: "消息",
  Took: "耗时",
  "Deleted at": "删除时间",
  Download: "下载",
  "Show details": "查看详情",
  "Show executions": "查看执行记录",
  "No executions found": "未找到执行记录",
  "Wait for the first execution to appear here": "首次执行后，它将显示在这里",
  "Execution details": "执行详情",
  "Restore execution": "恢复此执行",
  "Restore backup execution": "恢复备份执行",
  "Backup to": "恢复到",
  "Existing database": "现有数据库",
  "Other database": "其他数据库",
  "You can restore the backup to an existing database or any other database using a connection string":
    "可以将备份恢复到现有数据库，也可以使用连接字符串恢复到其他数据库",
  "Start restoration": "开始恢复",
  "Database or connection string is required": "必须选择数据库或填写连接字符串",
  "Database and connection string cannot be both set":
    "数据库和连接字符串不能同时设置",
  "Process started, check the restorations page for more details":
    "恢复过程已开始，请在恢复记录页面查看详情",
  "Please make sure the database you are restoring to is compatible with this version of psql and double-check that the picked database is the one you want to restore to.":
    "请确认目标数据库与此 psql 版本兼容，并再次核对所选数据库确实是要恢复到的数据库。",

  Execution: "执行",
  "Restoration details": "恢复详情",
  "No restorations found": "未找到恢复记录",
  "Wait for the first restoration to appear here": "首次恢复后，它将显示在这里",
  "If PG Back Web has helped you restore your database in an emergency, please":
    "如果 PG Back Web 曾帮助你在紧急情况下恢复数据库，请",
  "consider supporting the project,": "考虑支持本项目，",

  "Create webhook": "创建 Webhook",
  "Edit webhook": "编辑 Webhook",
  "Delete webhook": "删除 Webhook",
  "Duplicate webhook": "复制 Webhook",
  "Run webhook now": "立即运行 Webhook",
  "Webhook executions": "Webhook 执行记录",
  "Webhook execution details": "Webhook 执行详情",
  "My webhook": "我的 Webhook",
  "Event type": "事件类型",
  "Event types": "事件类型",
  "Select an event type": "选择事件类型",
  "Database targets": "数据库目标",
  "Destination targets": "存储目标",
  "Backup targets": "备份目标",
  "Activate webhook": "启用 Webhook",
  Method: "请求方法",
  Headers: "请求头",
  Body: "请求体",
  Targets: "目标数",
  General: "常规",
  Request: "请求",
  Response: "响应",
  Date: "日期",
  "More details": "更多详情",
  "No webhooks found": "未找到 Webhook",
  "Wait for the first webhook to appear here":
    "创建 Webhook 后，它将显示在这里",
  "Webhook updated": "Webhook 已更新",
  "Running webhook, check the webhook executions for more details":
    "Webhook 正在运行，请在 Webhook 执行记录中查看详情",
  "These are the event types that can trigger a webhook.":
    "以下事件类型可以触发 Webhook。",
  "Database healthy": "数据库恢复健康",
  "Database unhealthy": "数据库变为异常",
  "Destination healthy": "存储目标恢复健康",
  "Destination unhealthy": "存储目标变为异常",
  "Execution success": "执行成功",
  "Execution failed": "执行失败",
  "This event will be triggered when a database changes it's health status from unhealthy to healthy.":
    "数据库的健康状态从异常变为健康时触发此事件。",
  "This event will be triggered when a database changes it's health status from healthy to unhealthy.":
    "数据库的健康状态从健康变为异常时触发此事件。",
  "This event will be triggered when a destination changes it's health status from unhealthy to healthy.":
    "存储目标的健康状态从异常变为健康时触发此事件。",
  "This event will be triggered when a destination changes it's health status from healthy to unhealthy.":
    "存储目标的健康状态从健康变为异常时触发此事件。",
  "This event will be triggered when a backup execution is successful.":
    "备份执行成功时触发此事件。",
  "This event will be triggered when a backup execution fails.":
    "备份执行失败时触发此事件。",
  'By default it will send a { "Content-Type": "application/json" } header.':
    '默认发送 { "Content-Type": "application/json" } 请求头。',
  "By default it will send an empty json object {}.":
    "默认发送空 JSON 对象 {}。",

  "Update profile": "更新个人资料",
  "Your full name": "你的姓名",
  "Your email": "你的邮箱",
  "Change password": "修改密码",
  "New password": "新密码",
  "Confirm new password": "确认新密码",
  "Leave empty to keep your current password": "留空则保留当前密码",
  "Save changes": "保存更改",
  "Profile updated": "个人资料已更新",
  "Close all sessions": "关闭所有会话",
  "This will log you out from all devices including this one.":
    "这会在包括当前设备在内的所有设备上退出登录。",
  "Active sessions": "活动会话",
  "All sessions are open for a maximum of 12 hours.":
    "每个会话最长保持 12 小时。",
  "Login time": "登录时间",
  "IP address": "IP 地址",
  "User agent": "用户代理",

  Quantity: "数量",
  Healthy: "健康",
  Unhealthy: "异常",
  Active: "已启用",
  Inactive: "未启用",
  Running: "运行中",
  Success: "成功",
  Failed: "失败",
  Deleted: "已删除",
  running: "运行中",
  success: "成功",
  failed: "失败",
  deleted: "已删除",
  Yes: "是",
  No: "否",
  Local: "本地",
  "Unknown destination": "未知存储目标",
  "Chart waiting for data": "等待数据生成图表",
  "How to use PG Back Web": "如何使用 PG Back Web",
  "Add S3 destination (optional)": "添加 S3 存储目标（可选）",
  "Create backup": "创建备份",
  "Wait for executions": "等待执行",
  Previous: "上一步",
  Next: "下一步",
  'To add a database, click on the "Databases" menu item on the left sidebar. Then click on the "Add database" button. Fill in the form and click on the "Save" button. You can add as many databases as you want to backup.':
    "点击左侧菜单中的“数据库”，再点击“添加数据库”。填写表单并点击“保存”。你可以按需添加任意数量的待备份数据库。",
  'To add a destination, click on the "Destinations" menu item on the left sidebar. Then click on the "Add destination" button. Fill in the form and click on the "Save" button. You can add as many destinations as you want to store the backups. If you don\'t want to use S3 destinations and store the backups locally, you can skip this step.':
    "点击左侧菜单中的“存储目标”，再点击“添加存储目标”。填写表单并点击“保存”。你可以添加任意数量的备份存储目标；如果只使用本地存储，可跳过此步骤。",
  'To create a backup task you need to have at least one database and one destination. Click on the "Backup tasks" menu item on the left sidebar. Then click on the "Create backup task" button. Fill in the form and click on the "Save" button. You can create as many backup tasks as you want including any combination of databases and destinations.':
    "创建备份任务前至少需要一个数据库和一个存储目标。点击左侧菜单中的“备份任务”，再点击“创建备份任务”。填写表单并点击“保存”。你可以使用任意数据库和存储目标组合创建多个备份任务。",
  'When your backup is created and active, the system will start creating executions based on the schedule you defined. You can also create executions manually by clicking the "Run backup now" button on the backups list. You can see the executions on the "Executions" menu item on the left sidebar and then click on the "Show details" button to see the details, logs, and download or delete the backup file.':
    "备份任务创建并启用后，系统会按设定计划执行。也可在备份列表中点击“立即运行备份”手动执行。点击左侧“执行记录”，再点击“查看详情”，即可查看详情和日志，以及下载或删除备份文件。",

  Resource: "资源",
  Total: "总数",
  Error: "错误",
  "Tested at": "测试时间",
  "Test connection": "测试连接",
  "Connection successful": "连接成功",
  "Health check details": "健康检查详情",
  "Healthy (click for details)": "健康（点击查看详情）",
  "Unhealthy (click for details)": "异常（点击查看详情）",
  "Waiting for next test": "等待下次测试",
  'The health check runs automatically every 10 minutes, when PG Back Web starts, and when you click the "Test connection" button.':
    "健康检查每 10 分钟自动运行一次，也会在 PG Back Web 启动及点击“测试连接”时运行。",
  'The health check for both databases and destinations runs automatically every 10 minutes, when PG Back Web starts, and when you click the "Test connection" button on each resource. You can see additional information and error messages by clicking the health check button for each resource.':
    "数据库和存储目标的健康检查每 10 分钟自动运行一次，也会在 PG Back Web 启动及点击各资源的“测试连接”时运行。点击相应资源的健康状态可查看详细信息和错误消息。",

  Save: "保存",
  Delete: "删除",
  Confirm: "确认",
  Cancel: "取消",
  Okay: "确定",
  "Copy to clipboard": "复制到剪贴板",
  "Failed to change language": "语言切换失败",
  "Are you sure you want to delete this database?": "确定要删除此数据库吗？",
  "Are you sure you want to delete this destination?":
    "确定要删除此存储目标吗？",
  "Are you sure you want to delete this backup task?":
    "确定要删除此备份任务吗？",
  "Are you sure you want to duplicate this backup task?":
    "确定要复制此备份任务吗？",
  "Are you sure you want to restore this backup?": "确定要恢复此备份吗？",
  "Are you sure you want to delete this webhook?": "确定要删除此 Webhook 吗？",
  "Are you sure you want to duplicate this webhook?":
    "确定要复制此 Webhook 吗？",
  "Are you sure you want to close all your sessions?": "确定要关闭所有会话吗？",
  "Are you sure you want to delete this execution? It will delete the backup file from the destination and it can't be recovered.":
    "确定要删除此执行记录吗？这会从存储目标中删除备份文件，且无法恢复。",

  License: "许可证",
  "About the author": "关于作者",
  Repository: "代码仓库",
  "PG Back Web was born in July 2024 out of a need for a simple and user-friendly backup solution for self-hosted PostgreSQL databases. After searching extensively for an easy-to-use backup tool and not finding one, I decided to create my own. Its mission is to provide a straightforward web interface that makes managing PostgreSQL backups effortless and efficient.":
    "PG Back Web 诞生于 2024 年 7 月，源于为自托管 PostgreSQL 数据库寻找简单易用备份方案的需求。在广泛搜索却没有找到合适工具后，作者决定自行开发。它致力于提供直观的 Web 界面，让 PostgreSQL 备份管理轻松高效。",
  "PG Back Web Sponsors": "PG Back Web 赞助者",
  "Gold Sponsors 🏆": "金牌赞助者 🏆",
  "Silver Sponsors 🥈": "银牌赞助者 🥈",
  "Bronze Sponsors 🥉": "铜牌赞助者 🥉",
  "A big thank you to the following sponsors for supporting PG Back Web!":
    "衷心感谢以下赞助者对 PG Back Web 的支持！",
  "Your contributions help keep the project running and growing! 🚀":
    "你们的贡献帮助项目持续运行和成长！🚀",
  "You can become a sponsor or contribute to the project":
    "你也可以成为赞助者或为项目贡献力量",
  "even without sending money by using our referral links.":
    "也可以使用推荐链接，无需直接捐款。",
  "Learn more here.": "在此了解更多。",
  "learn how here.": "在此了解如何支持。",
  "Help support PG Back Web": "帮助支持 PG Back Web",
  "🙏 Thank you for considering supporting PG Back Web!":
    "🙏 感谢你考虑支持 PG Back Web！",
  "Every contribution, big or small, helps keep the project running and growing! 🚀":
    "每一份贡献，无论大小，都能帮助项目持续运行和成长！🚀",
  "is 100% free and open-source": "是完全免费且开源的软件",
  ", but maintaining and improving it takes time and resources.":
    "，但维护和改进它需要时间和资源。",
  "You can support the project in two ways:": "你可以通过两种方式支持本项目：",
  "1. 💛 Become a Sponsor & Get Featured!": "1. 💛 成为赞助者并获得展示！",
  "By becoming a sponsor,": "成为赞助者后，",
  "your personal/business name, photo/logo and a link will be featured inside every self-hosted instance of PG Back Web and in our GitHub repository":
    "你的个人或企业名称、照片或徽标及链接会展示在每个自托管的 PG Back Web 实例和 GitHub 仓库中",
  "giving you visibility while supporting open-source development.":
    "既获得曝光，也支持开源开发。",
  "Click below to read more, become a sponsor and be part of something great!":
    "点击下方了解详情，成为赞助者并参与这项有意义的事业！",
  "Become a sponsor": "成为赞助者",
  "2. 🔗 Use PG Back Web's Referral Links & Get Bonuses!":
    "2. 🔗 使用 PG Back Web 推荐链接并获取福利！",
  "Want to support PG Back Web without spending a dime?":
    "想不花钱也能支持 PG Back Web 吗？",
  "Use PG Back Web's referral links to access":
    "通过 PG Back Web 的推荐链接，可以获得",
  "amazing deals, free credits, and special bonuses":
    "超值优惠、免费额度和专属奖励",
  "on top services we personally recommend.":
    "这些都来自我们亲自推荐的优质服务。",
  "You get exclusive perks, and a small commission helps support PG Back Web -":
    "你能获得专属福利，少量佣金也会用于支持 PG Back Web——",
  "win-win!": "双赢！",
  "Text copied": "已复制",
  "Error copying text": "复制失败",
  "Become a gold sponsor": "成为金牌赞助者",
  "Become a silver sponsor": "成为银牌赞助者",
  "Become a bronze sponsor": "成为铜牌赞助者",
  "Join Hapi to easily buy stocks and crypto! Enjoy a 100% chance to win-win up to $500 in crypto rewards in your first deposit!":
    "加入 Hapi，轻松购买股票和加密货币！首次入金有机会获得最高 500 美元的加密货币奖励。",
  "Get started with Hetzner Cloud today and enjoy €20 in free credits just for signing up through this link! Their powerful cloud servers offer excellent performance at competitive prices. After you spend your first €10, I'll receive €10 in credits too, making it a win-win for both of us!":
    "通过此链接注册 Hetzner Cloud，即可获得 20 欧元免费额度。其云服务器性能强劲且价格实惠；当你首次消费 10 欧元后，推荐人也会获得 10 欧元额度。",
  "Sign up for DigitalOcean and unlock $200 in free cloud credits. Deploy your projects with reliable and high-performance servers.":
    "注册 DigitalOcean 即可获得 200 美元免费云额度，使用可靠的高性能服务器部署项目。",
  "Enjoy robust performance and scalable cloud infrastructure that power your projects from day one. Plus, receive free credits to get started.":
    "使用性能强劲、可弹性扩展的云基础设施，并获得免费额度来启动项目。",
};

function normalize(text) {
  return text.trim().replace(/\s+/g, " ");
}

function translate(text) {
  if (document.documentElement.lang === "en" || typeof text !== "string") {
    return text;
  }

  const normalized = normalize(text);
  let translated = zhCN[normalized];

  if (!translated) {
    const pageTitle = normalized.match(/^(.+) - PG Back Web$/);
    if (pageTitle)
      translated = `${zhCN[pageTitle[1]] || pageTitle[1]} - PG Back Web`;
  }
  if (!translated) {
    const days = normalized.match(/^(\d+) days$/);
    if (days) translated = `${days[1]} 天`;
  }
  if (!translated) {
    const count = normalized.match(
      /^(\d+) (Databases|Destinations|Backup tasks|Executions|Restorations)$/,
    );
    if (count) translated = `${count[1]} ${zhCN[count[2]]}`;
  }
  if (!translated && normalized.startsWith("This restoration uses psql v")) {
    translated = normalized.replace(
      "This restoration uses psql v",
      "本次恢复使用 psql v",
    );
  }
  if (!translated) {
    const referralDeal = normalized.match(/^Get (.+) deal$/);
    if (referralDeal) translated = `获取 ${referralDeal[1]} 优惠`;
  }
  if (!translated && normalized.startsWith("error in field ")) {
    const fields = {
      Name: "名称",
      Email: "邮箱",
      Password: "密码",
      PasswordConfirmation: "确认密码",
      Page: "页码",
      DatabaseID: "数据库",
      DestinationID: "存储目标",
      ConnectionString: "连接字符串",
      CronExpression: "Cron 表达式",
      TimeZone: "时区",
    };
    const rules = {
      required: "必填",
      email: "格式不正确",
      min: "小于最小值",
      max: "超过最大值",
      uuid: "格式不正确",
      eqfield: "两次输入不一致",
    };
    translated = normalized
      .split(", ")
      .map((part) => {
        const match = part.match(/^error in field ([^:]+): (.+)$/);
        if (!match) return part;
        return `${fields[match[1]] || match[1]}：${rules[match[2]] || match[2]}`;
      })
      .join("，");
  }
  if (!translated) return text;

  const leading = text.match(/^\s*/)?.[0] || "";
  const trailing = text.match(/\s*$/)?.[0] || "";
  return leading + translated + trailing;
}

function translateElement(root) {
  if (!root || root.nodeType !== Node.ELEMENT_NODE) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  for (const node of textNodes) {
    const tag = node.parentElement?.tagName;
    if (["SCRIPT", "STYLE", "CODE", "PRE", "TEXTAREA"].includes(tag)) continue;
    node.nodeValue = translate(node.nodeValue);
  }

  const attributes = [
    "placeholder",
    "title",
    "aria-label",
    "data-tip",
    "hx-confirm",
  ];
  for (const element of [root, ...root.querySelectorAll("*")]) {
    for (const attribute of attributes) {
      if (element.hasAttribute(attribute)) {
        element.setAttribute(
          attribute,
          translate(element.getAttribute(attribute)),
        );
      }
    }
  }
}

export function initI18n() {
  window.pbwTranslate = translate;
  window.alpineChangeLanguageButton = function () {
    return {
      language: "zh-CN",

      async setLanguage(language) {
        if (language === this.language) return;

        const response = await fetch(this.$root.dataset.languageUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "HX-Request": "true",
          },
          body: new URLSearchParams({ language }),
        });

        if (!response.ok) {
          window.toaster.error(
            window.pbwTranslate("Failed to change language"),
          );
          return;
        }

        window.location.reload();
      },

      init() {
        this.language = document.documentElement.lang === "en" ? "en" : "zh-CN";
      },
    };
  };

  document.addEventListener("DOMContentLoaded", () => {
    translateElement(document.documentElement);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "attributes") {
          const current = mutation.target.getAttribute(mutation.attributeName);
          const translated = translate(current);
          if (translated !== current) {
            mutation.target.setAttribute(mutation.attributeName, translated);
          }
          continue;
        }
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.TEXT_NODE) {
            const tag = node.parentElement?.tagName;
            if (!["SCRIPT", "STYLE", "CODE", "PRE", "TEXTAREA"].includes(tag)) {
              node.nodeValue = translate(node.nodeValue);
            }
          } else {
            translateElement(node);
          }
        }
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "placeholder",
        "title",
        "aria-label",
        "data-tip",
        "hx-confirm",
      ],
    });
  });
}
