/**
 * ============================================================
 * 马卡龙可爱软萌风 - 英语单词打卡 PWA 应用
 * 纯前端 HTML + CSS + JavaScript
 * 本地存储：LocalStorage
 * ============================================================
 */

// ==================== 内置词书数据 ====================
// 每套词书包含基础单词，字段：英文、英音音标、美音音标、中文释义数组、词源、例句数组

const BUILTIN_BOOKS = {
    zhongkao: {
        id: 'zhongkao',
        name: '中考英语',
        emoji: '📗',
        color: 'pink',
        description: '初中英语核心词汇',
        words: [
            { english:'abandon', phoneticUK:'/əˈbændən/', phoneticUS:'/əˈbændən/', meanings:['v.放弃','v.抛弃'], etymology:'源自古法语 abandoner，意为"放弃控制"', sentences:['He had to abandon his plan.','他不得不放弃他的计划。'] },
            { english:'ability', phoneticUK:'/əˈbɪləti/', phoneticUS:'/əˈbɪləti/', meanings:['n.能力','n.才能'], etymology:'源自拉丁语 habilitas，意为"适合、能力"', sentences:['She has the ability to learn fast.','她有快速学习的能力。'] },
            { english:'abroad', phoneticUK:'/əˈbrɔːd/', phoneticUS:'/əˈbrɔːd/', meanings:['adv.在国外','adv.到国外'], etymology:'源自古英语 on brede，意为"在广阔的地方"', sentences:['He dreams of studying abroad.','他梦想出国留学。'] },
            { english:'absent', phoneticUK:'/ˈæbsənt/', phoneticUS:'/ˈæbsənt/', meanings:['adj.缺席的','adj.不在的'], etymology:'源自拉丁语 absens，ab-（离开）+ esse（在）', sentences:['She was absent from school yesterday.','她昨天没来上学。'] },
            { english:'accept', phoneticUK:'/əkˈsept/', phoneticUS:'/əkˈsept/', meanings:['v.接受','v.同意'], etymology:'源自拉丁语 acceptare，ad-（向）+ capere（拿取）', sentences:['Please accept my apology.','请接受我的道歉。'] },
            { english:'accident', phoneticUK:'/ˈæksɪdənt/', phoneticUS:'/ˈæksɪdənt/', meanings:['n.事故','n.意外'], etymology:'源自拉丁语 accidens，ad-（向）+ cadere（落下）', sentences:['He was injured in a car accident.','他在车祸中受伤了。'] },
            { english:'achieve', phoneticUK:'/əˈtʃiːv/', phoneticUS:'/əˈtʃiːv/', meanings:['v.实现','v.达到'], etymology:'源自古法语 achever，意为"完成、结束"', sentences:['She worked hard to achieve her goal.','她努力实现了她的目标。'] },
            { english:'active', phoneticUK:'/ˈæktɪv/', phoneticUS:'/ˈæktɪv/', meanings:['adj.积极的','adj.活跃的'], etymology:'源自拉丁语 activus，agere（做、行动）的派生词', sentences:['He is active in sports.','他积极参加体育运动。'] },
            { english:'admire', phoneticUK:'/ədˈmaɪər/', phoneticUS:'/ədˈmaɪər/', meanings:['v.钦佩','v.欣赏'], etymology:'源自拉丁语 admirari，ad-（向）+ mirari（惊奇）', sentences:['I admire her courage.','我钦佩她的勇气。'] },
            { english:'advantage', phoneticUK:'/ədˈvɑːntɪdʒ/', phoneticUS:'/ədˈvæntɪdʒ/', meanings:['n.优势','n.有利条件'], etymology:'源自古法语 avantage，意为"在前面、优势"', sentences:['Being bilingual is a great advantage.','会双语是一个很大的优势。'] },
            { english:'adventure', phoneticUK:'/ədˈventʃər/', phoneticUS:'/ədˈventʃər/', meanings:['n.冒险','n.奇遇'], etymology:'源自拉丁语 adventurus，advenire（到来）的未来分词', sentences:['Life is an adventure.','人生就是一场冒险。'] },
            { english:'afford', phoneticUK:'/əˈfɔːd/', phoneticUS:'/əˈfɔːrd/', meanings:['v.负担得起','v.提供'], etymology:'源自古英语 geforthian，意为"推进、实现"', sentences:['I cannot afford a new car.','我买不起新车。'] },
            { english:'agreement', phoneticUK:'/əˈɡriːmənt/', phoneticUS:'/əˈɡriːmənt/', meanings:['n.协议','n.一致'], etymology:'源自古法语 agreer + -ment，意为"使满意"', sentences:['They signed the agreement.','他们签署了协议。'] },
            { english:'ancient', phoneticUK:'/ˈeɪnʃənt/', phoneticUS:'/ˈeɪnʃənt/', meanings:['adj.古代的','adj.古老的'], etymology:'源自拉丁语 ante（之前），引申为"古老的"', sentences:['This is an ancient temple.','这是一座古老的寺庙。'] },
            { english:'apologize', phoneticUK:'/əˈpɒlədʒaɪz/', phoneticUS:'/əˈpɑːlədʒaɪz/', meanings:['v.道歉','v.认错'], etymology:'源自希腊语 apologia，意为"辩护、辩解"', sentences:['You should apologize for being late.','你应该为迟到道歉。'] },
            { english:'appreciate', phoneticUK:'/əˈpriːʃieɪt/', phoneticUS:'/əˈpriːʃieɪt/', meanings:['v.感激','v.欣赏'], etymology:'源自拉丁语 appretiare，ad- + pretium（价值）', sentences:['I appreciate your help.','我感激你的帮助。'] },
            { english:'attend', phoneticUK:'/əˈtend/', phoneticUS:'/əˈtend/', meanings:['v.参加','v.出席'], etymology:'源自拉丁语 attendere，ad-（向）+ tendere（延伸）', sentences:['Will you attend the meeting?','你会参加会议吗？'] },
            { english:'attitude', phoneticUK:'/ˈætɪtjuːd/', phoneticUS:'/ˈætɪtuːd/', meanings:['n.态度','n.看法'], etymology:'源自意大利语 attitudine，意为"姿势、态度"', sentences:['A positive attitude is important.','积极的态度很重要。'] },
            { english:'balance', phoneticUK:'/ˈbæləns/', phoneticUS:'/ˈbæləns/', meanings:['n.平衡','v.使平衡'], etymology:'源自拉丁语 bilanx，bi-（二）+ lanx（盘子）', sentences:['Keep a balance between work and life.','保持工作与生活的平衡。'] },
            { english:'battery', phoneticUK:'/ˈbætəri/', phoneticUS:'/ˈbætəri/', meanings:['n.电池','n.一组'], etymology:'源自古法语 batterie，意为"打击、一组"', sentences:['My phone battery is low.','我的手机电池快没电了。'] },
            { english:'benefit', phoneticUK:'/ˈbenɪfɪt/', phoneticUS:'/ˈbenɪfɪt/', meanings:['n.好处','v.受益'], etymology:'源自拉丁语 benefactum（善行）', sentences:['Exercise benefits your health.','锻炼有益健康。'] },
            { english:'brave', phoneticUK:'/breɪv/', phoneticUS:'/breɪv/', meanings:['adj.勇敢的'], etymology:'源自意大利语 bravo（勇敢的）', sentences:['She is a brave girl.','她是个勇敢的女孩。'] },
            { english:'calm', phoneticUK:'/kɑːm/', phoneticUS:'/kɑːm/', meanings:['adj.平静的','v.使平静'], etymology:'源自希腊语 kauma（炎热→平静）', sentences:['Keep calm and carry on.','保持冷静，继续前进。'] },
            { english:'celebrate', phoneticUK:'/ˈselɪbreɪt/', phoneticUS:'/ˈselɪbreɪt/', meanings:['v.庆祝','v.赞美'], etymology:'源自拉丁语 celebrare（聚集庆祝）', sentences:['We celebrate Christmas every year.','我们每年庆祝圣诞节。'] },
            { english:'challenge', phoneticUK:'/ˈtʃælɪndʒ/', phoneticUS:'/ˈtʃælɪndʒ/', meanings:['n.挑战','v.质疑'], etymology:'源自古法语 chalenge（挑战）', sentences:['Learning English is a challenge.','学英语是一个挑战。'] },
            { english:'character', phoneticUK:'/ˈkærəktər/', phoneticUS:'/ˈkærəktər/', meanings:['n.性格','n.角色','n.字符'], etymology:'源自希腊语 kharakter（刻印的标记）', sentences:['He has a strong character.','他性格坚强。'] },
            { english:'comfortable', phoneticUK:'/ˈkʌmftəbl/', phoneticUS:'/ˈkʌmfərtəbl/', meanings:['adj.舒适的','adj.安逸的'], etymology:'源自拉丁语 comfortare（加强）', sentences:['This chair is very comfortable.','这把椅子很舒服。'] },
            { english:'communicate', phoneticUK:'/kəˈmjuːnɪkeɪt/', phoneticUS:'/kəˈmjuːnɪkeɪt/', meanings:['v.交流','v.传达'], etymology:'源自拉丁语 communicare（分享）', sentences:['We communicate by email.','我们通过邮件交流。'] },
            { english:'compare', phoneticUK:'/kəmˈpeər/', phoneticUS:'/kəmˈper/', meanings:['v.比较','v.对比'], etymology:'源自拉丁语 comparare（配对比较）', sentences:['Do not compare yourself to others.','不要拿自己和别人比较。'] },
            { english:'complete', phoneticUK:'/kəmˈpliːt/', phoneticUS:'/kəmˈpliːt/', meanings:['v.完成','adj.完整的'], etymology:'源自拉丁语 complere（填满）', sentences:['Please complete the form.','请填完这张表格。'] },
            { english:'confident', phoneticUK:'/ˈkɒnfɪdənt/', phoneticUS:'/ˈkɑːnfɪdənt/', meanings:['adj.自信的','adj.确信的'], etymology:'源自拉丁语 confidere（完全信任）', sentences:['She is confident about the exam.','她对考试很有信心。'] },
            { english:'continue', phoneticUK:'/kənˈtɪnjuː/', phoneticUS:'/kənˈtɪnjuː/', meanings:['v.继续','v.持续'], etymology:'源自拉丁语 continuare（连接不断）', sentences:['Please continue with your work.','请继续你的工作。'] },
            { english:'courage', phoneticUK:'/ˈkʌrɪdʒ/', phoneticUS:'/ˈkɜːrɪdʒ/', meanings:['n.勇气','n.胆量'], etymology:'源自拉丁语 cor（心脏）→勇气', sentences:['It takes courage to speak up.','说出来需要勇气。'] },
            { english:'create', phoneticUK:'/kriˈeɪt/', phoneticUS:'/kriˈeɪt/', meanings:['v.创造','v.创建'], etymology:'源自拉丁语 creare（创造）', sentences:['Artists create beautiful things.','艺术家创造美好的事物。'] },
            { english:'curious', phoneticUK:'/ˈkjʊəriəs/', phoneticUS:'/ˈkjʊriəs/', meanings:['adj.好奇的','adj.奇特的'], etymology:'源自拉丁语 curiosus（仔细的、好奇的）', sentences:['Children are naturally curious.','孩子天生好奇。'] },
            { english:'dangerous', phoneticUK:'/ˈdeɪndʒərəs/', phoneticUS:'/ˈdeɪndʒərəs/', meanings:['adj.危险的'], etymology:'源自古法语 dangereus', sentences:['Skydiving can be dangerous.','跳伞可能很危险。'] },
            { english:'decision', phoneticUK:'/dɪˈsɪʒn/', phoneticUS:'/dɪˈsɪʒn/', meanings:['n.决定','n.决心'], etymology:'源自拉丁语 decisio（切断→决断）', sentences:['Making a decision is hard sometimes.','做决定有时很难。'] },
            { english:'describe', phoneticUK:'/dɪˈskraɪb/', phoneticUS:'/dɪˈskraɪb/', meanings:['v.描述','v.形容'], etymology:'源自拉丁语 describere（写下）', sentences:['Can you describe what happened?','你能描述发生了什么吗？'] },
            { english:'develop', phoneticUK:'/dɪˈveləp/', phoneticUS:'/dɪˈveləp/', meanings:['v.发展','v.开发','v.培养'], etymology:'源自古法语 desveloper（展开）', sentences:['Reading develops your mind.','阅读开发你的思维。'] },
            { english:'discover', phoneticUK:'/dɪˈskʌvər/', phoneticUS:'/dɪˈskʌvər/', meanings:['v.发现','v.发觉'], etymology:'源自拉丁语 discooperire（揭开）', sentences:['Scientists discover new things every day.','科学家每天都在发现新事物。'] },
            { english:'encourage', phoneticUK:'/ɪnˈkʌrɪdʒ/', phoneticUS:'/ɪnˈkɜːrɪdʒ/', meanings:['v.鼓励','v.激励'], etymology:'源自古法语 encoragier（使有勇气）', sentences:['Parents should encourage their children.','父母应该鼓励孩子。'] },
            { english:'environment', phoneticUK:'/ɪnˈvaɪrənmənt/', phoneticUS:'/ɪnˈvaɪrənmənt/', meanings:['n.环境'], etymology:'源自法语 environ（周围）', sentences:['We must protect the environment.','我们必须保护环境。'] },
            { english:'excellent', phoneticUK:'/ˈeksələnt/', phoneticUS:'/ˈeksələnt/', meanings:['adj.优秀的','adj.极好的'], etymology:'源自拉丁语 excellere（超越）', sentences:['She did an excellent job.','她做得非常出色。'] },
            { english:'experience', phoneticUK:'/ɪkˈspɪəriəns/', phoneticUS:'/ɪkˈspɪriəns/', meanings:['n.经验','n.经历','v.体验'], etymology:'源自拉丁语 experientia（尝试）', sentences:['Travel is a great experience.','旅行是很好的经历。'] },
            { english:'explain', phoneticUK:'/ɪkˈspleɪn/', phoneticUS:'/ɪkˈspleɪn/', meanings:['v.解释','v.说明'], etymology:'源自拉丁语 explanare（摊平→解释）', sentences:['Can you explain this to me?','你能给我解释一下吗？'] },
            { english:'familiar', phoneticUK:'/fəˈmɪliər/', phoneticUS:'/fəˈmɪliər/', meanings:['adj.熟悉的','adj.常见的'], etymology:'源自拉丁语 familiaris（家庭的）', sentences:['This song sounds familiar.','这首歌听起来很熟悉。'] },
            { english:'generous', phoneticUK:'/ˈdʒenərəs/', phoneticUS:'/ˈdʒenərəs/', meanings:['adj.慷慨的','adj.大方的'], etymology:'源自拉丁语 generosus（出身高贵的）', sentences:['He is generous with his time.','他乐于花时间帮助别人。'] },
            { english:'honest', phoneticUK:'/ˈɒnɪst/', phoneticUS:'/ˈɑːnɪst/', meanings:['adj.诚实的','adj.正直的'], etymology:'源自拉丁语 honestus（可敬的）', sentences:['An honest person is trusted by all.','诚实的人被大家信任。'] },
            { english:'imagine', phoneticUK:'/ɪˈmædʒɪn/', phoneticUS:'/ɪˈmædʒɪn/', meanings:['v.想象','v.设想'], etymology:'源自拉丁语 imaginari（形成图像）', sentences:['Imagine a world without war.','想象一个没有战争的世界。'] }
        ]
    },
    gaokao: {
        id: 'gaokao',
        name: '高考英语',
        emoji: '📘',
        color: 'blue',
        description: '高中英语核心词汇',
        words: [
            { english:'abandon', phoneticUK:'/əˈbændən/', phoneticUS:'/əˈbændən/', meanings:['v.放弃','v.遗弃','v.放纵'], etymology:'源自古法语 abandoner，表示"放弃控制权"', sentences:['The crew had to abandon the ship.','船员不得不弃船。'] },
            { english:'abstract', phoneticUK:'/ˈæbstrækt/', phoneticUS:'/ˈæbstrækt/', meanings:['adj.抽象的','n.摘要'], etymology:'源自拉丁语 abstractus，abs-（离开）+ trahere（拉）', sentences:['The concept is too abstract to understand.','这个概念太抽象了，难以理解。'] },
            { english:'abundant', phoneticUK:'/əˈbʌndənt/', phoneticUS:'/əˈbʌndənt/', meanings:['adj.丰富的','adj.充裕的'], etymology:'源自拉丁语 abundare，ab-（离开）+ unda（波浪），意为"溢出"', sentences:['The region has abundant natural resources.','该地区自然资源丰富。'] },
            { english:'academic', phoneticUK:'/ˌækəˈdemɪk/', phoneticUS:'/ˌækəˈdemɪk/', meanings:['adj.学术的','adj.学院的'], etymology:'源自希腊语 akademeia（柏拉图学园所在地）', sentences:['She has excellent academic records.','她有优异的学业成绩。'] },
            { english:'accelerate', phoneticUK:'/əkˈseləreɪt/', phoneticUS:'/əkˈseləreɪt/', meanings:['v.加速','v.促进'], etymology:'源自拉丁语 accelerare，ad- + celer（快速）', sentences:['The car accelerated quickly.','汽车迅速加速了。'] },
            { english:'accommodation', phoneticUK:'/əˌkɒməˈdeɪʃn/', phoneticUS:'/əˌkɑːməˈdeɪʃn/', meanings:['n.住宿','n.适应'], etymology:'源自拉丁语 accommodare，使适合', sentences:['We need to find accommodation for the night.','我们需要找过夜的地方。'] },
            { english:'accompany', phoneticUK:'/əˈkʌmpəni/', phoneticUS:'/əˈkʌmpəni/', meanings:['v.陪伴','v.伴奏'], etymology:'源自古法语 acompaignier，a- + compaign（同伴）', sentences:['She accompanied me to the hospital.','她陪我去医院。'] },
            { english:'accomplish', phoneticUK:'/əˈkʌmplɪʃ/', phoneticUS:'/əˈkɑːmplɪʃ/', meanings:['v.完成','v.实现'], etymology:'源自拉丁语 adcomplere，完全填满', sentences:['He accomplished his mission.','他完成了任务。'] },
            { english:'accurate', phoneticUK:'/ˈækjərət/', phoneticUS:'/ˈækjərət/', meanings:['adj.准确的','adj.精确的'], etymology:'源自拉丁语 accuratus，精心准备的', sentences:['The data must be accurate.','数据必须准确。'] },
            { english:'acknowledge', phoneticUK:'/əkˈnɒlɪdʒ/', phoneticUS:'/əkˈnɑːlɪdʒ/', meanings:['v.承认','v.确认收到'], etymology:'源自古英语 oncnawan（知道）+ -leccan（使）', sentences:['He acknowledged his mistake.','他承认了自己的错误。'] },
            { english:'acquire', phoneticUK:'/əˈkwaɪər/', phoneticUS:'/əˈkwaɪər/', meanings:['v.获得','v.习得'], etymology:'源自拉丁语 acquirere，ad- + quaerere（寻求）', sentences:['It takes time to acquire a new skill.','习得新技能需要时间。'] },
            { english:'adapt', phoneticUK:'/əˈdæpt/', phoneticUS:'/əˈdæpt/', meanings:['v.适应','v.改编'], etymology:'源自拉丁语 adaptare，ad- + aptare（使适合）', sentences:['You need to adapt to the new environment.','你需要适应新环境。'] },
            { english:'adequate', phoneticUK:'/ˈædɪkwət/', phoneticUS:'/ˈædɪkwət/', meanings:['adj.足够的','adj.适当的'], etymology:'源自拉丁语 adaequare，使相等', sentences:['The supply is adequate for our needs.','供应足以满足我们的需求。'] },
            { english:'adjust', phoneticUK:'/əˈdʒʌst/', phoneticUS:'/əˈdʒʌst/', meanings:['v.调整','v.适应'], etymology:'源自古法语 ajuster，使正确', sentences:['Please adjust the volume.','请调节音量。'] },
            { english:'administration', phoneticUK:'/ədˌmɪnɪˈstreɪʃn/', phoneticUS:'/ədˌmɪnɪˈstreɪʃn/', meanings:['n.管理','n.行政'], etymology:'源自拉丁语 administrare，服务、管理', sentences:['The administration made a new policy.','行政部门制定了新政策。'] },
            { english:'adolescent', phoneticUK:'/ˌædəˈlesnt/', phoneticUS:'/ˌædəˈlesnt/', meanings:['n.青少年','adj.青春期的'], etymology:'源自拉丁语 adolescere，成长', sentences:['Adolescent behavior can be confusing.','青少年的行为可能令人困惑。'] },
            { english:'advocate', phoneticUK:'/ˈædvəkeɪt/', phoneticUS:'/ˈædvəkeɪt/', meanings:['v.提倡','n.倡导者'], etymology:'源自拉丁语 advocare，召唤来帮助', sentences:['He advocates for environmental protection.','他提倡环境保护。'] },
            { english:'affection', phoneticUK:'/əˈfekʃn/', phoneticUS:'/əˈfekʃn/', meanings:['n.喜爱','n.感情'], etymology:'源自拉丁语 affectio，影响、感情', sentences:['She has a deep affection for her students.','她对学生们有深厚的感情。'] },
            { english:'aggressive', phoneticUK:'/əˈɡresɪv/', phoneticUS:'/əˈɡresɪv/', meanings:['adj.侵略的','adj.好斗的'], etymology:'源自拉丁语 aggressus，进攻', sentences:['The dog became aggressive suddenly.','狗突然变得有攻击性。'] },
            { english:'alternative', phoneticUK:'/ɔːlˈtɜːnətɪv/', phoneticUS:'/ɔːlˈtɜːrnətɪv/', meanings:['n.替代方案','adj.替代的'], etymology:'源自拉丁语 alternare，交替', sentences:['We need to find an alternative solution.','我们需要找到替代方案。'] },
            { english:'ambitious', phoneticUK:'/æmˈbɪʃəs/', phoneticUS:'/æmˈbɪʃəs/', meanings:['adj.有雄心的','adj.野心勃勃的'], etymology:'源自拉丁语 ambitio（四处走动拉票）', sentences:['She is an ambitious young lawyer.','她是一位有抱负的年轻律师。'] },
            { english:'analyze', phoneticUK:'/ˈænəlaɪz/', phoneticUS:'/ˈænəlaɪz/', meanings:['v.分析','v.解析'], etymology:'源自希腊语 analusis（分解）', sentences:['We need to analyze the data carefully.','我们需要仔细分析数据。'] },
            { english:'anniversary', phoneticUK:'/ˌænɪˈvɜːsəri/', phoneticUS:'/ˌænɪˈvɜːrsəri/', meanings:['n.周年纪念日'], etymology:'源自拉丁语 anniversarius（每年回归的）', sentences:['They celebrated their 10th wedding anniversary.','他们庆祝了结婚十周年。'] },
            { english:'anticipate', phoneticUK:'/ænˈtɪsɪpeɪt/', phoneticUS:'/ænˈtɪsɪpeɪt/', meanings:['v.预期','v.期望','v.抢先'], etymology:'源自拉丁语 anticipare（提前采取）', sentences:['We anticipate a good harvest this year.','我们预期今年有个好收成。'] },
            { english:'anxiety', phoneticUK:'/æŋˈzaɪəti/', phoneticUS:'/æŋˈzaɪəti/', meanings:['n.焦虑','n.忧虑'], etymology:'源自拉丁语 anxietas（不安）', sentences:['Test anxiety affects many students.','考试焦虑影响很多学生。'] },
            { english:'apparent', phoneticUK:'/əˈpærənt/', phoneticUS:'/əˈpærənt/', meanings:['adj.明显的','adj.表面上的'], etymology:'源自拉丁语 apparere（出现）', sentences:['It became apparent that he was lying.','很明显他在说谎。'] },
            { english:'appetite', phoneticUK:'/ˈæpɪtaɪt/', phoneticUS:'/ˈæpɪtaɪt/', meanings:['n.食欲','n.胃口','n.欲望'], etymology:'源自拉丁语 appetitus（渴望）', sentences:['Exercise gives you a good appetite.','锻炼让你有好胃口。'] },
            { english:'approach', phoneticUK:'/əˈprəʊtʃ/', phoneticUS:'/əˈproʊtʃ/', meanings:['v.接近','n.方法','n.途径'], etymology:'源自拉丁语 appropiare（靠近）', sentences:['We need a new approach to this problem.','我们需要一个新方法解决这个问题。'] },
            { english:'appropriate', phoneticUK:'/əˈprəʊpriət/', phoneticUS:'/əˈproʊpriət/', meanings:['adj.适当的','v.挪用'], etymology:'源自拉丁语 appropriare（使成为自己的）', sentences:['Is this appropriate for a formal occasion?','这在正式场合合适吗？'] },
            { english:'arise', phoneticUK:'/əˈraɪz/', phoneticUS:'/əˈraɪz/', meanings:['v.出现','v.产生','v.起床'], etymology:'源自古英语 arisan（起来）', sentences:['Problems may arise at any time.','问题随时可能出现。'] },
            { english:'artificial', phoneticUK:'/ˌɑːtɪˈfɪʃl/', phoneticUS:'/ˌɑːrtɪˈfɪʃl/', meanings:['adj.人工的','adj.人造的'], etymology:'源自拉丁语 artificialis（人工的）', sentences:['Artificial intelligence is changing the world.','人工智能正在改变世界。'] },
            { english:'aspect', phoneticUK:'/ˈæspekt/', phoneticUS:'/ˈæspekt/', meanings:['n.方面','n.层面'], etymology:'源自拉丁语 aspectus（看法）', sentences:['We should consider every aspect of the plan.','我们应该考虑计划的每个方面。'] },
            { english:'assess', phoneticUK:'/əˈses/', phoneticUS:'/əˈses/', meanings:['v.评估','v.评定'], etymology:'源自拉丁语 assessare（评估税收）', sentences:['Teachers need to assess student progress.','老师需要评估学生的进步。'] },
            { english:'assign', phoneticUK:'/əˈsaɪn/', phoneticUS:'/əˈsaɪn/', meanings:['v.分配','v.指派'], etymology:'源自拉丁语 assignare（标记分配）', sentences:['The boss assigned me a new task.','老板给我分配了新任务。'] },
            { english:'assist', phoneticUK:'/əˈsɪst/', phoneticUS:'/əˈsɪst/', meanings:['v.帮助','v.协助'], etymology:'源自拉丁语 assistere（站在旁边）', sentences:['May I assist you with your luggage?','我可以帮你拿行李吗？'] },
            { english:'associate', phoneticUK:'/əˈsəʊʃieɪt/', phoneticUS:'/əˈsoʊʃieɪt/', meanings:['v.联想','v.交往','n.同事'], etymology:'源自拉丁语 associare（联合）', sentences:['People associate red with passion.','人们把红色与热情联系在一起。'] },
            { english:'atmosphere', phoneticUK:'/ˈætməsfɪər/', phoneticUS:'/ˈætməsfɪr/', meanings:['n.气氛','n.大气层'], etymology:'源自希腊语 atmos+ sphaira（蒸汽+球体）', sentences:['The restaurant has a romantic atmosphere.','这家餐厅有浪漫的气氛。'] },
            { english:'attach', phoneticUK:'/əˈtætʃ/', phoneticUS:'/əˈtætʃ/', meanings:['v.附上','v.系上','v.依恋'], etymology:'源自古法语 atachier（固定）', sentences:['Please attach your resume to the email.','请把简历附在邮件中。'] },
            { english:'attempt', phoneticUK:'/əˈtempt/', phoneticUS:'/əˈtempt/', meanings:['n.尝试','v.试图'], etymology:'源自拉丁语 attemptare（尝试）', sentences:['She made an attempt to break the record.','她尝试打破纪录。'] },
            { english:'attribute', phoneticUK:'/ˈætrɪbjuːt/', phoneticUS:'/ˈætrɪbjuːt/', meanings:['v.归因于','n.属性'], etymology:'源自拉丁语 attribuere（归于）', sentences:['He attributes his success to hard work.','他把成功归功于勤奋。'] },
            { english:'available', phoneticUK:'/əˈveɪləbl/', phoneticUS:'/əˈveɪləbl/', meanings:['adj.可用的','adj.有空的'], etymology:'源自古法语 a + valoir（有价值的）', sentences:['Is this seat available?','这个座位有人吗？'] },
            { english:'aware', phoneticUK:'/əˈweər/', phoneticUS:'/əˈwer/', meanings:['adj.意识到的','adj.知道的'], etymology:'源自古英语 gewær（小心的）', sentences:['Are you aware of the risks?','你意识到风险了吗？'] },
            { english:'barrier', phoneticUK:'/ˈbæriər/', phoneticUS:'/ˈbæriər/', meanings:['n.障碍','n.屏障'], etymology:'源自古法语 barriere（栅栏）', sentences:['Language can be a communication barrier.','语言可能是交流的障碍。'] },
            { english:'behave', phoneticUK:'/bɪˈheɪv/', phoneticUS:'/bɪˈheɪv/', meanings:['v.行为','v.表现'], etymology:'源自古英语 behabban（克制）', sentences:['Children should learn to behave properly.','孩子应该学会举止得体。'] },
            { english:'belong', phoneticUK:'/bɪˈlɒŋ/', phoneticUS:'/bɪˈlɔːŋ/', meanings:['v.属于','v.归属'], etymology:'源自中古英语 belongen', sentences:['This book belongs to me.','这本书属于我。'] },
            { english:'beneath', phoneticUK:'/bɪˈniːθ/', phoneticUS:'/bɪˈniːθ/', meanings:['prep.在...下方','adv.在下面'], etymology:'源自古英语 beneothan（下面）', sentences:['The treasure lay beneath the sand.','宝藏埋在沙下。'] },
            { english:'boundary', phoneticUK:'/ˈbaʊndri/', phoneticUS:'/ˈbaʊndri/', meanings:['n.边界','n.界限'], etymology:'源自 bound + -ary（界限）', sentences:['The river forms a natural boundary.','这条河形成自然边界。'] },
            { english:'brilliant', phoneticUK:'/ˈbrɪliənt/', phoneticUS:'/ˈbrɪliənt/', meanings:['adj.杰出的','adj.明亮的'], etymology:'源自法语 brillant（闪耀的）', sentences:['She had a brilliant idea.','她有一个绝妙的主意。'] },
            { english:'budget', phoneticUK:'/ˈbʌdʒɪt/', phoneticUS:'/ˈbʌdʒɪt/', meanings:['n.预算','v.做预算'], etymology:'源自拉丁语 bulga（皮包）→ 预算', sentences:['We need to stick to our budget.','我们需要按预算行事。'] },
            { english:'campaign', phoneticUK:'/kæmˈpeɪn/', phoneticUS:'/kæmˈpeɪn/', meanings:['n.运动','n.战役','v.参加运动'], etymology:'源自拉丁语 campania（开阔地）→ 战场', sentences:['They launched a marketing campaign.','他们发起了一场营销活动。'] }
        ]
    },
    cet4: {
        id: 'cet4',
        name: '大学四级',
        emoji: '📙',
        color: 'mint',
        description: 'CET-4 四级考试词汇',
        words: [
            { english:'abandon', phoneticUK:'/əˈbændən/', phoneticUS:'/əˈbændən/', meanings:['v.放弃','v.抛弃','v.放纵于'], etymology:'源自古法语 abandoner，放弃控制', sentences:['They abandoned the project due to lack of funds.','由于缺乏资金，他们放弃了这个项目。','She abandoned herself to despair.','她陷入了绝望之中。'] },
            { english:'absorb', phoneticUK:'/əbˈzɔːb/', phoneticUS:'/əbˈzɔːrb/', meanings:['v.吸收','v.吸引注意力'], etymology:'源自拉丁语 absorbere，ab- + sorbere（吸入）', sentences:['Plants absorb carbon dioxide.','植物吸收二氧化碳。','He was absorbed in his book.','他沉浸在书中。'] },
            { english:'abuse', phoneticUK:'/əˈbjuːz/', phoneticUS:'/əˈbjuːz/', meanings:['v.滥用','v.虐待','n.滥用'], etymology:'源自拉丁语 abusus，ab- + uti（使用）', sentences:['He abused his power as a manager.','他滥用了作为经理的权力。'] },
            { english:'access', phoneticUK:'/ˈækses/', phoneticUS:'/ˈækses/', meanings:['n.通道','v.访问','n.使用权'], etymology:'源自拉丁语 accessus，接近', sentences:['Students have access to the library.','学生可以使用图书馆。'] },
            { english:'accomplish', phoneticUK:'/əˈkʌmplɪʃ/', phoneticUS:'/əˈkɑːmplɪʃ/', meanings:['v.完成','v.实现'], etymology:'源自拉丁语 adcomplere，完全填满', sentences:['She accomplished her goal of running a marathon.','她完成了跑马拉松的目标。'] },
            { english:'account', phoneticUK:'/əˈkaʊnt/', phoneticUS:'/əˈkaʊnt/', meanings:['n.账户','n.描述','v.解释'], etymology:'源自古法语 aconter，计算', sentences:['I opened a bank account.','我开了一个银行账户。','How do you account for the delay?','你怎么解释延误？'] },
            { english:'accumulate', phoneticUK:'/əˈkjuːmjəleɪt/', phoneticUS:'/əˈkjuːmjəleɪt/', meanings:['v.积累','v.堆积'], etymology:'源自拉丁语 accumulare，堆起来', sentences:['Dust accumulates quickly in this room.','这个房间灰尘堆积很快。'] },
            { english:'accurate', phoneticUK:'/ˈækjərət/', phoneticUS:'/ˈækjərət/', meanings:['adj.准确的','adj.精确的'], etymology:'源自拉丁语 accuratus，精心准备的', sentences:['The weather forecast was accurate.','天气预报很准确。'] },
            { english:'accuse', phoneticUK:'/əˈkjuːz/', phoneticUS:'/əˈkjuːz/', meanings:['v.指责','v.控告'], etymology:'源自拉丁语 accusare，责备', sentences:['She accused him of lying.','她指责他说谎。'] },
            { english:'achieve', phoneticUK:'/əˈtʃiːv/', phoneticUS:'/əˈtʃiːv/', meanings:['v.实现','v.达到','v.取得'], etymology:'源自古法语 achever，完成', sentences:['He achieved excellent results in the exam.','他在考试中取得优异成绩。'] },
            { english:'acknowledge', phoneticUK:'/əkˈnɒlɪdʒ/', phoneticUS:'/əkˈnɑːlɪdʒ/', meanings:['v.承认','v.感谢'], etymology:'源自古英语 oncnawan + -leccan', sentences:['She acknowledged receiving the gift.','她确认收到了礼物。'] },
            { english:'adapt', phoneticUK:'/əˈdæpt/', phoneticUS:'/əˈdæpt/', meanings:['v.适应','v.改编'], etymology:'源自拉丁语 adaptare', sentences:['The movie was adapted from a novel.','这部电影改编自一本小说。'] },
            { english:'adequate', phoneticUK:'/ˈædɪkwət/', phoneticUS:'/ˈædɪkwət/', meanings:['adj.足够的','adj.胜任的'], etymology:'源自拉丁语 adaequare', sentences:['The salary is adequate for a comfortable life.','这份薪水足够过舒适的生活。'] },
            { english:'adjust', phoneticUK:'/əˈdʒʌst/', phoneticUS:'/əˈdʒʌst/', meanings:['v.调整','v.适应'], etymology:'源自古法语 ajuster', sentences:['She adjusted her schedule to fit the meeting.','她调整了日程以适应会议。'] },
            { english:'admire', phoneticUK:'/ədˈmaɪər/', phoneticUS:'/ədˈmaɪər/', meanings:['v.钦佩','v.欣赏'], etymology:'源自拉丁语 admirari', sentences:['I admire people who never give up.','我钦佩永不放弃的人。'] },
            { english:'adopt', phoneticUK:'/əˈdɒpt/', phoneticUS:'/əˈdɑːpt/', meanings:['v.采用','v.收养'], etymology:'源自拉丁语 adoptare，选择', sentences:['The company adopted a new strategy.','公司采用了新策略。'] },
            { english:'advance', phoneticUK:'/ədˈvɑːns/', phoneticUS:'/ədˈvæns/', meanings:['v.前进','n.进步','adj.预先的'], etymology:'源自古法语 avancier', sentences:['Technology advances rapidly.','科技进步迅速。'] },
            { english:'advertise', phoneticUK:'/ˈædvətaɪz/', phoneticUS:'/ˈædvərtaɪz/', meanings:['v.做广告','v.宣传'], etymology:'源自拉丁语 advertere，转向', sentences:['They advertise their products on social media.','他们在社交媒体上为产品做广告。'] },
            { english:'affect', phoneticUK:'/əˈfekt/', phoneticUS:'/əˈfekt/', meanings:['v.影响','v.感动'], etymology:'源自拉丁语 afficere，影响', sentences:['The weather affects our mood.','天气影响我们的心情。'] },
            { english:'afford', phoneticUK:'/əˈfɔːd/', phoneticUS:'/əˈfɔːrd/', meanings:['v.负担得起','v.提供'], etymology:'源自古英语 geforthian', sentences:['Can we afford this house?','我们买得起这栋房子吗？'] },
            { english:'agency', phoneticUK:'/ˈeɪdʒənsi/', phoneticUS:'/ˈeɪdʒənsi/', meanings:['n.代理机构','n.中介'], etymology:'源自拉丁语 agere（做）', sentences:['She works for a travel agency.','她在一家旅行社工作。'] },
            { english:'agenda', phoneticUK:'/əˈdʒendə/', phoneticUS:'/əˈdʒendə/', meanings:['n.议程','n.议事日程'], etymology:'源自拉丁语 agenda（要做的事）', sentences:['What is on the agenda today?','今天的议程是什么？'] },
            { english:'aggressive', phoneticUK:'/əˈɡresɪv/', phoneticUS:'/əˈɡresɪv/', meanings:['adj.侵略的','adj.积极进取的'], etymology:'源自拉丁语 aggressus（攻击）', sentences:['An aggressive sales strategy boosted profits.','激进的销售策略提高了利润。'] },
            { english:'allocate', phoneticUK:'/ˈæləkeɪt/', phoneticUS:'/ˈæləkeɪt/', meanings:['v.分配','v.拨出'], etymology:'源自拉丁语 allocare（放置）', sentences:['The government allocated funds for healthcare.','政府为医疗保健拨了款。'] },
            { english:'amateur', phoneticUK:'/ˈæmətər/', phoneticUS:'/ˈæmətər/', meanings:['n.业余爱好者','adj.业余的'], etymology:'源自法语 amateur（爱好者）', sentences:['He is an amateur photographer.','他是个业余摄影师。'] },
            { english:'ambassador', phoneticUK:'/æmˈbæsədər/', phoneticUS:'/æmˈbæsədər/', meanings:['n.大使','n.代表'], etymology:'源自拉丁语 ambactus（仆人）→使者', sentences:['She served as ambassador to France.','她担任驻法国大使。'] },
            { english:'analyze', phoneticUK:'/ˈænəlaɪz/', phoneticUS:'/ˈænəlaɪz/', meanings:['v.分析','v.解析'], etymology:'源自希腊语 analusis（分解）', sentences:['We analyzed the survey results.','我们分析了调查结果。'] },
            { english:'anniversary', phoneticUK:'/ˌænɪˈvɜːsəri/', phoneticUS:'/ˌænɪˈvɜːrsəri/', meanings:['n.周年纪念日'], etymology:'源自拉丁语 anniversarius（每年回归的）', sentences:['Happy wedding anniversary!','结婚纪念日快乐！'] },
            { english:'appliance', phoneticUK:'/əˈplaɪəns/', phoneticUS:'/əˈplaɪəns/', meanings:['n.电器','n.器具'], etymology:'源自 apply + -ance（应用之物）', sentences:['The kitchen is full of modern appliances.','厨房里满是现代电器。'] },
            { english:'applicant', phoneticUK:'/ˈæplɪkənt/', phoneticUS:'/ˈæplɪkənt/', meanings:['n.申请人','n.求职者'], etymology:'源自拉丁语 applicare（申请）', sentences:['There were over 200 applicants for the job.','这份工作有200多个申请者。'] },
            { english:'appointment', phoneticUK:'/əˈpɔɪntmənt/', phoneticUS:'/əˈpɔɪntmənt/', meanings:['n.约会','n.任命'], etymology:'源自古法语 apointier（安排）', sentences:['I have a dental appointment at 3pm.','我下午三点有个牙医预约。'] },
            { english:'architecture', phoneticUK:'/ˈɑːkɪtektʃər/', phoneticUS:'/ˈɑːrkɪtektʃər/', meanings:['n.建筑','n.建筑学'], etymology:'源自希腊语 arkhitekton（主建筑师）', sentences:['The city has beautiful architecture.','这座城市有美丽的建筑。'] },
            { english:'artificial', phoneticUK:'/ˌɑːtɪˈfɪʃl/', phoneticUS:'/ˌɑːrtɪˈfɪʃl/', meanings:['adj.人工的','adj.人造的'], etymology:'源自拉丁语 artificialis', sentences:['Artificial flowers can look very real.','人造花可以看起来很逼真。'] },
            { english:'assemble', phoneticUK:'/əˈsembl/', phoneticUS:'/əˈsembl/', meanings:['v.组装','v.集合'], etymology:'源自拉丁语 assimilare（使相似）', sentences:['The workers assemble cars on the production line.','工人在生产线上组装汽车。'] },
            { english:'assessment', phoneticUK:'/əˈsesmənt/', phoneticUS:'/əˈsesmənt/', meanings:['n.评估','n.评定'], etymology:'源自拉丁语 assessare', sentences:['The course includes a final assessment.','课程包括期末评估。'] },
            { english:'associate', phoneticUK:'/əˈsəʊʃieɪt/', phoneticUS:'/əˈsoʊʃieɪt/', meanings:['v.联想','n.同事','adj.副的'], etymology:'源自拉丁语 associare（联合）', sentences:['He is an associate professor at Harvard.','他是哈佛大学的副教授。'] },
            { english:'atmosphere', phoneticUK:'/ˈætməsfɪər/', phoneticUS:'/ˈætməsfɪr/', meanings:['n.气氛','n.大气层'], etymology:'源自希腊语 atmos + sphaira', sentences:['The atmosphere at the concert was electric.','音乐会的气氛令人兴奋。'] },
            { english:'attain', phoneticUK:'/əˈteɪn/', phoneticUS:'/əˈteɪn/', meanings:['v.达到','v.获得'], etymology:'源自拉丁语 attingere（触及）', sentences:['He attained his goal of becoming a pilot.','他实现了成为飞行员的目标。'] },
            { english:'authority', phoneticUK:'/ɔːˈθɒrəti/', phoneticUS:'/əˈθɔːrəti/', meanings:['n.权威','n.当局','n.权力'], etymology:'源自拉丁语 auctoritas（权威）', sentences:['She is a leading authority on climate change.','她是气候变化的权威专家。'] },
            { english:'available', phoneticUK:'/əˈveɪləbl/', phoneticUS:'/əˈveɪləbl/', meanings:['adj.可用的','adj.有空的'], etymology:'源自古法语 a + valoir', sentences:['The report will be available online.','报告将在网上提供。'] },
            { english:'award', phoneticUK:'/əˈwɔːd/', phoneticUS:'/əˈwɔːrd/', meanings:['n.奖项','v.授予'], etymology:'源自古法语 eswarder（决定）', sentences:['She won the best actress award.','她获得了最佳女演员奖。'] },
            { english:'barrier', phoneticUK:'/ˈbæriər/', phoneticUS:'/ˈbæriər/', meanings:['n.障碍','n.屏障'], etymology:'源自古法语 barriere', sentences:['Trade barriers affect the global economy.','贸易壁垒影响全球经济。'] },
            { english:'beneficial', phoneticUK:'/ˌbenɪˈfɪʃl/', phoneticUS:'/ˌbenɪˈfɪʃl/', meanings:['adj.有益的','adj.有利的'], etymology:'源自拉丁语 beneficium（恩惠）', sentences:['Exercise is beneficial to your health.','锻炼有益健康。'] },
            { english:'billion', phoneticUK:'/ˈbɪljən/', phoneticUS:'/ˈbɪljən/', meanings:['n.十亿','adj.无数的'], etymology:'源自法语 billion', sentences:['The company is worth over a billion dollars.','这家公司价值超过十亿美元。'] },
            { english:'bonus', phoneticUK:'/ˈbəʊnəs/', phoneticUS:'/ˈboʊnəs/', meanings:['n.奖金','n.额外的好处'], etymology:'源自拉丁语 bonus（好的）', sentences:['Employees received a year-end bonus.','员工收到了年终奖。'] },
            { english:'brand', phoneticUK:'/brænd/', phoneticUS:'/brænd/', meanings:['n.品牌','n.商标'], etymology:'源自古英语 brand（烙印→标记）', sentences:['This brand is known for quality.','这个品牌以质量著称。'] },
            { english:'budget', phoneticUK:'/ˈbʌdʒɪt/', phoneticUS:'/ˈbʌdʒɪt/', meanings:['n.预算','v.做预算'], etymology:'源自拉丁语 bulga（皮包）', sentences:['The project went over budget.','项目超预算了。'] },
            { english:'campaign', phoneticUK:'/kæmˈpeɪn/', phoneticUS:'/kæmˈpeɪn/', meanings:['n.运动','n.活动','v.发起运动'], etymology:'源自拉丁语 campania（开阔地→战场）', sentences:['They launched a campaign to raise awareness.','他们发起了一场提高意识的活动。'] },
            { english:'candidate', phoneticUK:'/ˈkændɪdət/', phoneticUS:'/ˈkændɪdət/', meanings:['n.候选人','n.应试者'], etymology:'源自拉丁语 candidatus（穿白衣者）', sentences:['There are three candidates for the position.','这个职位有三个候选人。'] },
            { english:'capable', phoneticUK:'/ˈkeɪpəbl/', phoneticUS:'/ˈkeɪpəbl/', meanings:['adj.有能力的','adj.能够的'], etymology:'源自拉丁语 capere（拿、抓住）', sentences:['She is capable of handling this task.','她有能力处理这个任务。'] }
        ]
    },
    cet6: {
        id: 'cet6',
        name: '大学六级',
        emoji: '📕',
        color: 'purple',
        description: 'CET-6 六级考试词汇',
        words: [
            { english:'abnormal', phoneticUK:'/æbˈnɔːml/', phoneticUS:'/æbˈnɔːrml/', meanings:['adj.不正常的','adj.反常的'], etymology:'ab-（偏离）+ normal（正常的）', sentences:['The test results were abnormal.','检测结果异常。'] },
            { english:'abolish', phoneticUK:'/əˈbɒlɪʃ/', phoneticUS:'/əˈbɑːlɪʃ/', meanings:['v.废除','v.取消'], etymology:'源自拉丁语 abolere，摧毁', sentences:['Slavery was abolished in the 19th century.','奴隶制在19世纪被废除了。'] },
            { english:'absurd', phoneticUK:'/əbˈsɜːd/', phoneticUS:'/əbˈsɜːrd/', meanings:['adj.荒谬的','adj.可笑的'], etymology:'源自拉丁语 absurdus，不协调的', sentences:['It is absurd to believe such rumors.','相信这样的谣言是荒谬的。'] },
            { english:'abundance', phoneticUK:'/əˈbʌndəns/', phoneticUS:'/əˈbʌndəns/', meanings:['n.丰富','n.充裕'], etymology:'源自拉丁语 abundantia，溢出', sentences:['There is an abundance of wildlife in this area.','这个地区有丰富的野生动物。'] },
            { english:'abuse', phoneticUK:'/əˈbjuːs/', phoneticUS:'/əˈbjuːs/', meanings:['n.滥用','n.虐待','v.滥用'], etymology:'源自拉丁语 abusus，错误使用', sentences:['Drug abuse is a serious problem.','药物滥用是一个严重的问题。'] },
            { english:'accelerate', phoneticUK:'/əkˈseləreɪt/', phoneticUS:'/əkˈseləreɪt/', meanings:['v.加速','v.促进'], etymology:'源自拉丁语 accelerare', sentences:['The reform accelerated economic growth.','改革加速了经济增长。'] },
            { english:'accessible', phoneticUK:'/əkˈsesəbl/', phoneticUS:'/əkˈsesəbl/', meanings:['adj.可接近的','adj.易懂的'], etymology:'源自拉丁语 accessibilis', sentences:['The museum is accessible to wheelchair users.','博物馆对轮椅使用者无障碍。'] },
            { english:'accommodate', phoneticUK:'/əˈkɒmədeɪt/', phoneticUS:'/əˈkɑːmədeɪt/', meanings:['v.容纳','v.适应','v.提供住宿'], etymology:'源自拉丁语 accommodare', sentences:['The hotel can accommodate 500 guests.','酒店可容纳500位客人。'] },
            { english:'accompany', phoneticUK:'/əˈkʌmpəni/', phoneticUS:'/əˈkʌmpəni/', meanings:['v.伴随','v.伴奏','v.陪同'], etymology:'源自古法语 acompaignier', sentences:['Lightning often accompanies thunder.','闪电常伴随雷声。'] },
            { english:'accomplishment', phoneticUK:'/əˈkʌmplɪʃmənt/', phoneticUS:'/əˈkɑːmplɪʃmənt/', meanings:['n.成就','n.才艺'], etymology:'源自 accomplish + -ment', sentences:['Graduating was her greatest accomplishment.','毕业是她最大的成就。'] },
            { english:'accountability', phoneticUK:'/əˌkaʊntəˈbɪləti/', phoneticUS:'/əˌkaʊntəˈbɪləti/', meanings:['n.责任','n.问责制'], etymology:'account + ability', sentences:['Leaders must have accountability.','领导者必须勇于承担责任。'] },
            { english:'accumulate', phoneticUK:'/əˈkjuːmjəleɪt/', phoneticUS:'/əˈkjuːmjəleɪt/', meanings:['v.积累','v.累积'], etymology:'源自拉丁语 accumulare', sentences:['Knowledge accumulates over time.','知识日积月累。'] },
            { english:'acquaintance', phoneticUK:'/əˈkweɪntəns/', phoneticUS:'/əˈkweɪntəns/', meanings:['n.熟人','n.认识'], etymology:'源自古法语 acointier，使人认识', sentences:['He is an old acquaintance of mine.','他是我的一位老熟人。'] },
            { english:'activate', phoneticUK:'/ˈæktɪveɪt/', phoneticUS:'/ˈæktɪveɪt/', meanings:['v.激活','v.启动'], etymology:'源自 active + -ate', sentences:['Click the link to activate your account.','点击链接激活账户。'] },
            { english:'acute', phoneticUK:'/əˈkjuːt/', phoneticUS:'/əˈkjuːt/', meanings:['adj.严重的','adj.敏锐的'], etymology:'源自拉丁语 acutus，尖锐的', sentences:['The patient is in acute pain.','病人处于剧痛之中。'] },
            { english:'administer', phoneticUK:'/ədˈmɪnɪstər/', phoneticUS:'/ədˈmɪnɪstər/', meanings:['v.管理','v.执行','v.给予'], etymology:'源自拉丁语 administrare', sentences:['The nurse administers medicine to patients.','护士给病人服药。'] },
            { english:'adolescence', phoneticUK:'/ˌædəˈlesns/', phoneticUS:'/ˌædəˈlesns/', meanings:['n.青春期','n.青少年时期'], etymology:'源自拉丁语 adolescentia', sentences:['Adolescence is a time of change.','青春期是一个变化的时期。'] },
            { english:'adverse', phoneticUK:'/ˈædvɜːs/', phoneticUS:'/ˈædvɜːrs/', meanings:['adj.不利的','adj.相反的'], etymology:'源自拉丁语 adversus，转过来的', sentences:['The medicine may have adverse effects.','这种药可能有不良副作用。'] },
            { english:'advocate', phoneticUK:'/ˈædvəkeɪt/', phoneticUS:'/ˈædvəkeɪt/', meanings:['v.倡导','n.倡导者','n.律师'], etymology:'源自拉丁语 advocare', sentences:['She advocates for animal rights.','她倡导动物权利。'] },
            { english:'aesthetic', phoneticUK:'/iːsˈθetɪk/', phoneticUS:'/esˈθetɪk/', meanings:['adj.美学的','adj.审美的'], etymology:'源自希腊语 aisthetikos，感知的', sentences:['The design has great aesthetic appeal.','这个设计具有很好的美感。'] },
            { english:'aggravate', phoneticUK:'/ˈæɡrəveɪt/', phoneticUS:'/ˈæɡrəveɪt/', meanings:['v.加重','v.使恶化','v.激怒'], etymology:'源自拉丁语 aggravare（加重）', sentences:['Pollution aggravates respiratory diseases.','污染加重呼吸系统疾病。'] },
            { english:'aggregate', phoneticUK:'/ˈæɡrɪɡət/', phoneticUS:'/ˈæɡrɪɡət/', meanings:['n.总计','v.聚集'], etymology:'源自拉丁语 aggregare', sentences:['The aggregate cost was enormous.','总成本巨大。'] },
            { english:'alienate', phoneticUK:'/ˈeɪliəneɪt/', phoneticUS:'/ˈeɪliəneɪt/', meanings:['v.疏远','v.使格格不入'], etymology:'源自拉丁语 alienare', sentences:['His arrogance alienated his friends.','他的傲慢疏远了朋友。'] },
            { english:'allege', phoneticUK:'/əˈledʒ/', phoneticUS:'/əˈledʒ/', meanings:['v.声称','v.指控'], etymology:'源自拉丁语 allegare', sentences:['The plaintiff alleges breach of contract.','原告声称违约。'] },
            { english:'alleviate', phoneticUK:'/əˈliːvieɪt/', phoneticUS:'/əˈliːvieɪt/', meanings:['v.减轻','v.缓和'], etymology:'源自拉丁语 alleviare', sentences:['Medicine alleviates the symptoms.','药物缓解了症状。'] },
            { english:'alternate', phoneticUK:'/ˈɔːltəneɪt/', phoneticUS:'/ˈɔːltərneɪt/', meanings:['v.交替','adj.轮流的'], etymology:'源自拉丁语 alternare', sentences:['Sun and rain alternated all day.','晴天和雨天交替了一整天。'] },
            { english:'ambiguous', phoneticUK:'/æmˈbɪɡjuəs/', phoneticUS:'/æmˈbɪɡjuəs/', meanings:['adj.模棱两可的','adj.含糊的'], etymology:'源自拉丁语 ambiguus', sentences:['The contract contains ambiguous terms.','合同含有模糊条款。'] },
            { english:'amend', phoneticUK:'/əˈmend/', phoneticUS:'/əˈmend/', meanings:['v.修改','v.改进'], etymology:'源自拉丁语 emendare（修正）', sentences:['The constitution was amended in 2020.','宪法于2020年修订。'] },
            { english:'analogy', phoneticUK:'/əˈnælədʒi/', phoneticUS:'/əˈnælədʒi/', meanings:['n.类比','n.相似'], etymology:'源自希腊语 analogia', sentences:['He explained the concept using an analogy.','他用类比解释了这个概念。'] },
            { english:'anguish', phoneticUK:'/ˈæŋɡwɪʃ/', phoneticUS:'/ˈæŋɡwɪʃ/', meanings:['n.痛苦','v.使痛苦'], etymology:'源自拉丁语 angustia（狭窄→痛苦）', sentences:['She cried out in anguish.','她痛苦地哭喊。'] },
            { english:'anonymous', phoneticUK:'/əˈnɒnɪməs/', phoneticUS:'/əˈnɑːnɪməs/', meanings:['adj.匿名的'], etymology:'源自希腊语 anonymos', sentences:['The letter was sent by an anonymous sender.','信是匿名发送者寄的。'] },
            { english:'apparatus', phoneticUK:'/ˌæpəˈreɪtəs/', phoneticUS:'/ˌæpəˈrætəs/', meanings:['n.仪器','n.机构'], etymology:'源自拉丁语 apparatus', sentences:['The lab has state-of-the-art apparatus.','实验室有最先进的仪器。'] },
            { english:'appraisal', phoneticUK:'/əˈpreɪzl/', phoneticUS:'/əˈpreɪzl/', meanings:['n.评估','n.鉴定'], etymology:'源自 appraise + -al', sentences:['The annual appraisal is next week.','年度评估在下周。'] },
            { english:'appropriate', phoneticUK:'/əˈprəʊpriət/', phoneticUS:'/əˈproʊpriət/', meanings:['adj.适当的','v.挪用'], etymology:'源自拉丁语 appropriare', sentences:['Is this dress appropriate for the occasion?','这件裙子适合这个场合吗？'] },
            { english:'apt', phoneticUK:'/æpt/', phoneticUS:'/æpt/', meanings:['adj.恰当的','adj.有…倾向的'], etymology:'源自拉丁语 aptus（适合）', sentences:['He is apt to forget things.','他容易忘事。'] },
            { english:'array', phoneticUK:'/əˈreɪ/', phoneticUS:'/əˈreɪ/', meanings:['n.一系列','v.排列'], etymology:'源自古法语 areer（排列）', sentences:['The store offers an array of products.','商店提供一系列产品。'] },
            { english:'articulate', phoneticUK:'/ɑːˈtɪkjuleɪt/', phoneticUS:'/ɑːrˈtɪkjuleɪt/', meanings:['v.清晰表达','adj.口齿清晰的'], etymology:'源自拉丁语 articulare', sentences:['She is an articulate speaker.','她是一个口齿清晰的演讲者。'] },
            { english:'ascend', phoneticUK:'/əˈsend/', phoneticUS:'/əˈsend/', meanings:['v.上升','v.攀登'], etymology:'源自拉丁语 ascendere', sentences:['The plane ascended into the clouds.','飞机升入云层。'] },
            { english:'ascertain', phoneticUK:'/ˌæsəˈteɪn/', phoneticUS:'/ˌæsərˈteɪn/', meanings:['v.查明','v.确定'], etymology:'源自古法语 acertener', sentences:['The police are trying to ascertain the cause.','警方正在努力查明原因。'] },
            { english:'ascribe', phoneticUK:'/əˈskraɪb/', phoneticUS:'/əˈskraɪb/', meanings:['v.归因于','v.把…归属于'], etymology:'源自拉丁语 ascribere', sentences:['He ascribed his failure to bad luck.','他把失败归咎于运气不好。'] },
            { english:'assert', phoneticUK:'/əˈsɜːt/', phoneticUS:'/əˈsɜːrt/', meanings:['v.断言','v.维护'], etymology:'源自拉丁语 asserere', sentences:['She asserted her authority as manager.','她维护了作为经理的权威。'] },
            { english:'assimilate', phoneticUK:'/əˈsɪmɪleɪt/', phoneticUS:'/əˈsɪmɪleɪt/', meanings:['v.吸收','v.同化'], etymology:'源自拉丁语 assimilare', sentences:['New employees need time to assimilate.','新员工需要时间来适应融入。'] },
            { english:'auction', phoneticUK:'/ˈɔːkʃn/', phoneticUS:'/ˈɔːkʃn/', meanings:['n.拍卖','v.拍卖'], etymology:'源自拉丁语 auctio（增加）', sentences:['The painting sold for $10 million at auction.','这幅画在拍卖中以一千万美元成交。'] },
            { english:'authentic', phoneticUK:'/ɔːˈθentɪk/', phoneticUS:'/ɔːˈθentɪk/', meanings:['adj.真正的','adj.可靠的'], etymology:'源自希腊语 authentikos', sentences:['This is an authentic Ming vase.','这是一个真正的明代花瓶。'] },
            { english:'authorize', phoneticUK:'/ˈɔːθəraɪz/', phoneticUS:'/ˈɔːθəraɪz/', meanings:['v.授权','v.批准'], etymology:'源自拉丁语 auctorizare', sentences:['Only the manager can authorize this payment.','只有经理能批准这笔付款。'] },
            { english:'avail', phoneticUK:'/əˈveɪl/', phoneticUS:'/əˈveɪl/', meanings:['v.有用','n.效用'], etymology:'源自古法语 a + valoir', sentences:['He tried but to no avail.','他试了但无济于事。'] },
            { english:'avert', phoneticUK:'/əˈvɜːt/', phoneticUS:'/əˈvɜːrt/', meanings:['v.避免','v.转移'], etymology:'源自拉丁语 avertere（转开）', sentences:['Swift action averted a disaster.','迅速行动避免了一场灾难。'] },
            { english:'baffle', phoneticUK:'/ˈbæfl/', phoneticUS:'/ˈbæfl/', meanings:['v.使困惑','v.难倒'], etymology:'可能源自苏格兰语', sentences:['The puzzle baffled even the experts.','这个谜题甚至难倒了专家。'] },
            { english:'bankruptcy', phoneticUK:'/ˈbæŋkrʌptsi/', phoneticUS:'/ˈbæŋkrʌptsi/', meanings:['n.破产','n.倒闭'], etymology:'源自意大利语 banca rotta（破凳子→破产）', sentences:['The company filed for bankruptcy.','公司申请了破产。'] },
            { english:'barren', phoneticUK:'/ˈbærən/', phoneticUS:'/ˈbærən/', meanings:['adj.贫瘠的','adj.不育的'], etymology:'源自古法语 baraigne', sentences:['The desert is barren and lifeless.','沙漠荒芜而没有生命。'] }
        ]
    },
    kaoyan: {
        id: 'kaoyan',
        name: '考研英语',
        emoji: '📓',
        color: 'peach',
        description: '考研英语核心词汇',
        words: [
            { english:'abdicate', phoneticUK:'/ˈæbdɪkeɪt/', phoneticUS:'/ˈæbdɪkeɪt/', meanings:['v.退位','v.放弃职责'], etymology:'源自拉丁语 abdicare，ab- + dicare（宣布）', sentences:['The king abdicated the throne.','国王退位了。'] },
            { english:'aberration', phoneticUK:'/ˌæbəˈreɪʃn/', phoneticUS:'/ˌæbəˈreɪʃn/', meanings:['n.反常','n.偏差'], etymology:'源自拉丁语 aberrare，偏离', sentences:['The warm weather in winter is an aberration.','冬季温暖天气是一种反常现象。'] },
            { english:'abeyance', phoneticUK:'/əˈbeɪəns/', phoneticUS:'/əˈbeɪəns/', meanings:['n.暂时搁置','n.中止'], etymology:'源自古法语 abeance，张开', sentences:['The plan is in abeyance until further notice.','计划暂时搁置，等待进一步通知。'] },
            { english:'abjure', phoneticUK:'/əbˈdʒʊər/', phoneticUS:'/əbˈdʒʊr/', meanings:['v.发誓放弃','v.公开否认'], etymology:'源自拉丁语 abjurare，发誓放弃', sentences:['He abjured his former beliefs.','他发誓放弃以前的信仰。'] },
            { english:'abnegation', phoneticUK:'/ˌæbnɪˈɡeɪʃn/', phoneticUS:'/ˌæbnɪˈɡeɪʃn/', meanings:['n.自我克制','n.放弃'], etymology:'源自拉丁语 abnegare，否认', sentences:['Self-abnegation is required for some professions.','某些职业需要自我牺牲精神。'] },
            { english:'abreast', phoneticUK:'/əˈbrest/', phoneticUS:'/əˈbrest/', meanings:['adv.并肩','adv.并列'], etymology:'a- + breast（胸部）', sentences:['Walk three abreast on the path.','三人并肩走在路上。','Keep abreast of current events.','跟上时事。'] },
            { english:'abrogate', phoneticUK:'/ˈæbrəɡeɪt/', phoneticUS:'/ˈæbrəɡeɪt/', meanings:['v.废除','v.取消'], etymology:'源自拉丁语 abrogare，废除法律', sentences:['The treaty was abrogated by the new government.','新政府废除了该条约。'] },
            { english:'abscond', phoneticUK:'/əbˈskɒnd/', phoneticUS:'/əbˈskɑːnd/', meanings:['v.潜逃','v.隐匿'], etymology:'源自拉丁语 abscondere，藏起来', sentences:['The suspect absconded with the money.','嫌疑人携款潜逃。'] },
            { english:'abstain', phoneticUK:'/əbˈsteɪn/', phoneticUS:'/əbˈsteɪn/', meanings:['v.戒除','v.弃权'], etymology:'源自拉丁语 abstinere，克制', sentences:['He abstains from alcohol.','他戒酒。','Many voters abstained.','许多选民投了弃权票。'] },
            { english:'abstemious', phoneticUK:'/əbˈstiːmiəs/', phoneticUS:'/əbˈstiːmiəs/', meanings:['adj.有节制的','adj.饮食适度的'], etymology:'源自拉丁语 abstemius，克制的', sentences:['He leads an abstemious lifestyle.','他过着节制的生活方式。'] },
            { english:'abstruse', phoneticUK:'/əbˈstruːs/', phoneticUS:'/əbˈstruːs/', meanings:['adj.深奥的','adj.难懂的'], etymology:'源自拉丁语 abstrudere，隐藏的', sentences:['The professor explained an abstruse concept.','教授解释了一个深奥的概念。'] },
            { english:'accede', phoneticUK:'/əkˈsiːd/', phoneticUS:'/əkˈsiːd/', meanings:['v.同意','v.就任'], etymology:'源自拉丁语 accedere，走近、同意', sentences:['The president acceded to the demands.','总统同意了这些要求。'] },
            { english:'accentuate', phoneticUK:'/əkˈsentʃueɪt/', phoneticUS:'/əkˈsentʃueɪt/', meanings:['v.强调','v.使突出'], etymology:'源自拉丁语 accentuare', sentences:['The lighting accentuates the architecture.','灯光突出了建筑特色。'] },
            { english:'accolade', phoneticUK:'/ˈækəleɪd/', phoneticUS:'/ˈækəleɪd/', meanings:['n.荣誉','n.赞扬'], etymology:'源自法语 accolade，拥抱', sentences:['She received many accolades for her work.','她的工作得到了许多赞誉。'] },
            { english:'accost', phoneticUK:'/əˈkɒst/', phoneticUS:'/əˈkɔːst/', meanings:['v.搭讪','v.上前攀谈'], etymology:'源自拉丁语 accostare，靠近', sentences:['A stranger accosted me on the street.','一个陌生人在街上向我搭讪。'] },
            { english:'accrue', phoneticUK:'/əˈkruː/', phoneticUS:'/əˈkruː/', meanings:['v.积累','v.自然增长'], etymology:'源自拉丁语 accrescere，增长', sentences:['Interest accrues on the savings account.','储蓄账户产生利息。'] },
            { english:'acerbic', phoneticUK:'/əˈsɜːbɪk/', phoneticUS:'/əˈsɜːrbɪk/', meanings:['adj.尖刻的','adj.酸的'], etymology:'源自拉丁语 acerbus，苦的、酸的', sentences:['His acerbic comments hurt many people.','他尖刻的评论伤害了很多人。'] },
            { english:'acme', phoneticUK:'/ˈækmi/', phoneticUS:'/ˈækmi/', meanings:['n.顶点','n.巅峰'], etymology:'源自希腊语 akme，顶点', sentences:['She reached the acme of her career.','她达到了事业的巅峰。'] },
            { english:'acquiesce', phoneticUK:'/ˌækwiˈes/', phoneticUS:'/ˌækwiˈes/', meanings:['v.默许','v.勉强同意'], etymology:'源自拉丁语 acquiescere，安静下来', sentences:['He acquiesced to their request.','他勉强同意了他们的请求。'] },
            { english:'acrimony', phoneticUK:'/ˈækrɪməni/', phoneticUS:'/ˈækrɪmoʊni/', meanings:['n.尖刻','n.激烈'], etymology:'源自拉丁语 acrimonia，尖锐', sentences:['The debate was filled with acrimony.','辩论充满了火药味。'] },
            { english:'adamant', phoneticUK:'/ˈædəmənt/', phoneticUS:'/ˈædəmənt/', meanings:['adj.坚定不移的','adj.固执的'], etymology:'源自希腊语 adamas（金刚石）', sentences:['She was adamant about her decision.','她对自己的决定坚定不移。'] },
            { english:'adept', phoneticUK:'/əˈdept/', phoneticUS:'/əˈdept/', meanings:['adj.熟练的','n.能手'], etymology:'源自拉丁语 adeptus（获得→掌握）', sentences:['He is adept at solving complex problems.','他擅长解决复杂问题。'] },
            { english:'admonish', phoneticUK:'/ədˈmɒnɪʃ/', phoneticUS:'/ədˈmɑːnɪʃ/', meanings:['v.告诫','v.责备'], etymology:'源自拉丁语 admonere（警告）', sentences:['The teacher admonished the student for cheating.','老师因作弊告诫了学生。'] },
            { english:'adorn', phoneticUK:'/əˈdɔːn/', phoneticUS:'/əˈdɔːrn/', meanings:['v.装饰','v.装扮'], etymology:'源自拉丁语 adornare', sentences:['Flowers adorned the wedding hall.','鲜花装饰了婚礼大厅。'] },
            { english:'adulterate', phoneticUK:'/əˈdʌltəreɪt/', phoneticUS:'/əˈdʌltəreɪt/', meanings:['v.掺假','v.掺杂'], etymology:'源自拉丁语 adulterare（掺假）', sentences:['The milk was adulterated with water.','牛奶里掺了水。'] },
            { english:'affable', phoneticUK:'/ˈæfəbl/', phoneticUS:'/ˈæfəbl/', meanings:['adj.和蔼可亲的','adj.友善的'], etymology:'源自拉丁语 affabilis（易于交谈的）', sentences:['The host was affable and welcoming.','主人和蔼可亲，热情好客。'] },
            { english:'affiliation', phoneticUK:'/əˌfɪliˈeɪʃn/', phoneticUS:'/əˌfɪliˈeɪʃn/', meanings:['n.隶属关系','n.从属'], etymology:'源自拉丁语 affiliare', sentences:['Please state your political affiliation.','请说明你的政治派别。'] },
            { english:'affinity', phoneticUK:'/əˈfɪnəti/', phoneticUS:'/əˈfɪnəti/', meanings:['n.亲和力','n.密切关系'], etymology:'源自拉丁语 affinitas（姻亲关系）', sentences:['She has a natural affinity for music.','她对音乐有天生的亲和力。'] },
            { english:'affluent', phoneticUK:'/ˈæfluənt/', phoneticUS:'/ˈæfluənt/', meanings:['adj.富裕的','adj.丰富的'], etymology:'源自拉丁语 affluere（流向）', sentences:['He grew up in an affluent family.','他在富裕家庭长大。'] },
            { english:'agenda', phoneticUK:'/əˈdʒendə/', phoneticUS:'/əˈdʒendə/', meanings:['n.议程','n.议事日程'], etymology:'源自拉丁语 agenda（要做的事）', sentences:['Climate change is high on the agenda.','气候变化在议程上排在前面。'] },
            { english:'aggravate', phoneticUK:'/ˈæɡrəveɪt/', phoneticUS:'/ˈæɡrəveɪt/', meanings:['v.加重','v.恶化','v.惹恼'], etymology:'源自拉丁语 aggravare', sentences:['Scratching only aggravates the itch.','搔抓只会加重瘙痒。'] },
            { english:'aggregate', phoneticUK:'/ˈæɡrɪɡət/', phoneticUS:'/ˈæɡrɪɡət/', meanings:['n.总计','v.聚集','adj.总的'], etymology:'源自拉丁语 aggregare', sentences:['The aggregate wealth of the top 1% is staggering.','前1%的总财富惊人。'] },
            { english:'allege', phoneticUK:'/əˈledʒ/', phoneticUS:'/əˈledʒ/', meanings:['v.声称','v.指控'], etymology:'源自拉丁语 allegare', sentences:['The defendant alleges that evidence was fabricated.','被告声称证据是伪造的。'] },
            { english:'alleviate', phoneticUK:'/əˈliːvieɪt/', phoneticUS:'/əˈliːvieɪt/', meanings:['v.减轻','v.缓和'], etymology:'源自拉丁语 alleviare', sentences:['Donations helped alleviate the suffering.','捐赠帮助减轻了痛苦。'] },
            { english:'ambiguous', phoneticUK:'/æmˈbɪɡjuəs/', phoneticUS:'/æmˈbɪɡjuəs/', meanings:['adj.模棱两可的','adj.含糊的'], etymology:'源自拉丁语 ambiguus', sentences:['The wording is deliberately ambiguous.','措辞故意模棱两可。'] },
            { english:'amend', phoneticUK:'/əˈmend/', phoneticUS:'/əˈmend/', meanings:['v.修改','v.修正'], etymology:'源自拉丁语 emendare', sentences:['Congress voted to amend the bill.','国会投票修改法案。'] },
            { english:'analogy', phoneticUK:'/əˈnælədʒi/', phoneticUS:'/əˈnælədʒi/', meanings:['n.类比','n.相似'], etymology:'源自希腊语 analogia', sentences:['He drew an analogy between the heart and a pump.','他把心脏比作水泵。'] },
            { english:'anguish', phoneticUK:'/ˈæŋɡwɪʃ/', phoneticUS:'/ˈæŋɡwɪʃ/', meanings:['n.极度痛苦','v.使痛苦'], etymology:'源自拉丁语 angustia', sentences:['The parents waited in anguish for news.','父母在痛苦中等待消息。'] },
            { english:'anonymous', phoneticUK:'/əˈnɒnɪməs/', phoneticUS:'/əˈnɑːnɪməs/', meanings:['adj.匿名的','adj.无名的'], etymology:'源自希腊语 anonymos', sentences:['The poem was written by an anonymous author.','这首诗是一位匿名作者写的。'] },
            { english:'antagonism', phoneticUK:'/ænˈtæɡənɪzəm/', phoneticUS:'/ænˈtæɡənɪzəm/', meanings:['n.对抗','n.敌对'], etymology:'源自希腊语 antagonisma', sentences:['There is growing antagonism between the two groups.','两个群体之间的对抗日益加剧。'] },
            { english:'apparatus', phoneticUK:'/ˌæpəˈreɪtəs/', phoneticUS:'/ˌæpəˈrætəs/', meanings:['n.仪器','n.机构','n.器官'], etymology:'源自拉丁语 apparatus', sentences:['The entire state apparatus was mobilized.','整个国家机器都被动员起来了。'] },
            { english:'appraisal', phoneticUK:'/əˈpreɪzl/', phoneticUS:'/əˈpreɪzl/', meanings:['n.评估','n.评价'], etymology:'源自 appraise + -al', sentences:['She gave an honest appraisal of the situation.','她对局势做了诚实的评估。'] },
            { english:'apprehend', phoneticUK:'/ˌæprɪˈhend/', phoneticUS:'/ˌæprɪˈhend/', meanings:['v.逮捕','v.理解','v.忧虑'], etymology:'源自拉丁语 apprehendere', sentences:['The suspect was apprehended at the airport.','嫌疑人在机场被逮捕。'] },
            { english:'arbitrary', phoneticUK:'/ˈɑːbɪtrəri/', phoneticUS:'/ˈɑːrbɪtreri/', meanings:['adj.任意的','adj.武断的'], etymology:'源自拉丁语 arbitrarius', sentences:['The rules seem arbitrary and unfair.','规则似乎武断且不公。'] },
            { english:'articulate', phoneticUK:'/ɑːˈtɪkjuleɪt/', phoneticUS:'/ɑːrˈtɪkjuleɪt/', meanings:['v.清晰表达','adj.口齿清晰的'], etymology:'源自拉丁语 articulare', sentences:['She articulated the companys vision brilliantly.','她出色地阐述了公司愿景。'] },
            { english:'ascertain', phoneticUK:'/ˌæsəˈteɪn/', phoneticUS:'/ˌæsərˈteɪn/', meanings:['v.查明','v.确定'], etymology:'源自古法语 acertener', sentences:['A thorough investigation ascertained the truth.','彻底调查查明了真相。'] },
            { english:'aspire', phoneticUK:'/əˈspaɪər/', phoneticUS:'/əˈspaɪər/', meanings:['v.渴望','v.有志于'], etymology:'源自拉丁语 aspirare', sentences:['Young people aspire to make a difference.','年轻人渴望有所作为。'] },
            { english:'assault', phoneticUK:'/əˈsɔːlt/', phoneticUS:'/əˈsɔːlt/', meanings:['n.攻击','v.袭击'], etymology:'源自拉丁语 adsaltare（猛扑）', sentences:['He was charged with assault.','他被控袭击罪。'] },
            { english:'assimilate', phoneticUK:'/əˈsɪmɪleɪt/', phoneticUS:'/əˈsɪmɪleɪt/', meanings:['v.吸收','v.同化','v.融入'], etymology:'源自拉丁语 assimilare', sentences:['It takes time to assimilate into a new culture.','融入新文化需要时间。'] },
            { english:'atrocity', phoneticUK:'/əˈtrɒsəti/', phoneticUS:'/əˈtrɑːsəti/', meanings:['n.暴行','n.凶恶'], etymology:'源自拉丁语 atrocitas', sentences:['War atrocities should never be forgotten.','战争暴行永远不应被遗忘。'] }
        ]
    },
    // 红宝书考研词汇
    hongbaoshu: {
        id: 'hongbaoshu',
        name: '红宝书考研词汇',
        emoji: '📔',
        color: 'red',
        description: '考研英语红宝书必考词',
        words: [
            { english:'abolish', phoneticUK:'/əˈbɒlɪʃ/', phoneticUS:'/əˈbɑːlɪʃ/', meanings:['v.废除','v.取消'], etymology:'源自拉丁语 abolere（摧毁）', sentences:['The outdated law was finally abolished.','这项过时的法律终于被废除了。'] },
            { english:'absurd', phoneticUK:'/əbˈsɜːd/', phoneticUS:'/əbˈsɜːrd/', meanings:['adj.荒谬的','adj.荒唐的'], etymology:'源自拉丁语 absurdus（不协调）', sentences:['It seems absurd to refuse such a good offer.','拒绝这么好的提议似乎很荒谬。'] },
            { english:'abuse', phoneticUK:'/əˈbjuːs/', phoneticUS:'/əˈbjuːs/', meanings:['n.滥用','v.虐待','n.辱骂'], etymology:'源自拉丁语 abusus（错误使用）', sentences:['Substance abuse destroys many lives.','药物滥用毁掉了许多人的生活。'] },
            { english:'accelerate', phoneticUK:'/əkˈseləreɪt/', phoneticUS:'/əkˈseləreɪt/', meanings:['v.加速','v.促进'], etymology:'源自拉丁语 accelerare（加快）', sentences:['The new policy accelerated economic growth.','新政策加速了经济增长。'] },
            { english:'access', phoneticUK:'/ˈækses/', phoneticUS:'/ˈækses/', meanings:['n.通道','v.访问','n.机会'], etymology:'源自拉丁语 accessus（接近）', sentences:['Everyone should have access to education.','每个人都应该有机会接受教育。'] },
            { english:'accommodate', phoneticUK:'/əˈkɒmədeɪt/', phoneticUS:'/əˈkɑːmədeɪt/', meanings:['v.容纳','v.适应','v.提供食宿'], etymology:'源自拉丁语 accommodare（使适合）', sentences:['The hotel can accommodate up to 300 guests.','这家酒店最多可容纳300位客人。'] },
            { english:'accompany', phoneticUK:'/əˈkʌmpəni/', phoneticUS:'/əˈkʌmpəni/', meanings:['v.陪伴','v.伴随','v.伴奏'], etymology:'源自古法语 acompaignier', sentences:['She accompanied her mother to the doctor.','她陪母亲去看医生。'] },
            { english:'accomplish', phoneticUK:'/əˈkʌmplɪʃ/', phoneticUS:'/əˈkɑːmplɪʃ/', meanings:['v.完成','v.实现','v.达到'], etymology:'源自拉丁语 adcomplere（完全填满）', sentences:['He accomplished his mission against all odds.','他克服万难完成了任务。'] },
            { english:'account', phoneticUK:'/əˈkaʊnt/', phoneticUS:'/əˈkaʊnt/', meanings:['n.账户','n.叙述','v.解释'], etymology:'源自古法语 aconter（计算）', sentences:['You must account for every expense.','你必须说明每一笔开支。'] },
            { english:'accumulate', phoneticUK:'/əˈkjuːmjəleɪt/', phoneticUS:'/əˈkjuːmjəleɪt/', meanings:['v.积累','v.堆积'], etymology:'源自拉丁语 accumulare（堆积）', sentences:['Wealth tends to accumulate over generations.','财富往往在几代人中积累。'] },
            { english:'accurate', phoneticUK:'/ˈækjərət/', phoneticUS:'/ˈækjərət/', meanings:['adj.准确的','adj.精确的'], etymology:'源自拉丁语 accuratus（谨慎准备的）', sentences:['Accurate data is essential for research.','准确的数据对研究至关重要。'] },
            { english:'accuse', phoneticUK:'/əˈkjuːz/', phoneticUS:'/əˈkjuːz/', meanings:['v.指责','v.控告'], etymology:'源自拉丁语 accusare', sentences:['He was accused of stealing company secrets.','他被指控窃取公司机密。'] },
            { english:'achieve', phoneticUK:'/əˈtʃiːv/', phoneticUS:'/əˈtʃiːv/', meanings:['v.实现','v.取得','v.获得'], etymology:'源自古法语 achever（完成）', sentences:['She achieved her dream of becoming a doctor.','她实现了成为医生的梦想。'] },
            { english:'acknowledge', phoneticUK:'/əkˈnɒlɪdʒ/', phoneticUS:'/əkˈnɑːlɪdʒ/', meanings:['v.承认','v.确认','v.感谢'], etymology:'源自古英语 oncnawan + -leccan', sentences:['He finally acknowledged the truth.','他终于承认了真相。'] },
            { english:'acquire', phoneticUK:'/əˈkwaɪər/', phoneticUS:'/əˈkwaɪər/', meanings:['v.获得','v.习得','v.收购'], etymology:'源自拉丁语 acquirere（寻求到）', sentences:['It takes years to acquire fluency in a language.','流利掌握一门语言需要多年时间。'] },
            { english:'adapt', phoneticUK:'/əˈdæpt/', phoneticUS:'/əˈdæpt/', meanings:['v.适应','v.改编'], etymology:'源自拉丁语 adaptare（使适合）', sentences:['Species must adapt to changing environments.','物种必须适应不断变化的环境。'] },
            { english:'adequate', phoneticUK:'/ˈædɪkwət/', phoneticUS:'/ˈædɪkwət/', meanings:['adj.足够的','adj.适当的'], etymology:'源自拉丁语 adaequare（使相等）', sentences:['The facilities are barely adequate for our needs.','这些设施勉强满足我们的需求。'] },
            { english:'adhere', phoneticUK:'/ədˈhɪər/', phoneticUS:'/ədˈhɪr/', meanings:['v.黏附','v.坚持','v.遵守'], etymology:'源自拉丁语 adhaerere（粘住）', sentences:['We must adhere to the safety regulations.','我们必须遵守安全规定。'] },
            { english:'adjacent', phoneticUK:'/əˈdʒeɪsnt/', phoneticUS:'/əˈdʒeɪsnt/', meanings:['adj.邻近的','adj.毗连的'], etymology:'源自拉丁语 adjacere（位于旁边）', sentences:['The library is adjacent to the main building.','图书馆位于主楼旁边。'] },
            { english:'adjust', phoneticUK:'/əˈdʒʌst/', phoneticUS:'/əˈdʒʌst/', meanings:['v.调整','v.校准','v.适应'], etymology:'源自古法语 ajuster（使正确）', sentences:['You need to adjust your attitude.','你需要调整你的态度。'] },
            // ===== 以下为红宝书核心必考词扩充 =====
            { english:'ambitious', phoneticUK:'/æmˈbɪʃəs/', phoneticUS:'/æmˈbɪʃəs/', meanings:['adj.有雄心的','adj.野心勃勃的'], etymology:'源自拉丁语 ambitio（四处游说拉票）', sentences:['He is an ambitious entrepreneur.','他是一位雄心勃勃的企业家。'] },
            { english:'anonymous', phoneticUK:'/əˈnɒnɪməs/', phoneticUS:'/əˈnɑːnɪməs/', meanings:['adj.匿名的','adj.不知名的'], etymology:'源自希腊语 anonymos（无名的）', sentences:['The donor wishes to remain anonymous.','捐赠者希望保持匿名。'] },
            { english:'anticipate', phoneticUK:'/ænˈtɪsɪpeɪt/', phoneticUS:'/ænˈtɪsɪpeɪt/', meanings:['v.预期','v.期望','v.抢先'], etymology:'源自拉丁语 anticipare（提前采取）', sentences:['We anticipate a rise in demand.','我们预期需求会上升。'] },
            { english:'apparatus', phoneticUK:'/ˌæpəˈreɪtəs/', phoneticUS:'/ˌæpəˈrætəs/', meanings:['n.仪器','n.机构','n.器官'], etymology:'源自拉丁语 apparatus（装备）', sentences:['The laboratory has sophisticated apparatus.','实验室有精密仪器。'] },
            { english:'appliance', phoneticUK:'/əˈplaɪəns/', phoneticUS:'/əˈplaɪəns/', meanings:['n.电器','n.器具','n.应用'], etymology:'源自 apply + -ance', sentences:['Home appliances make life easier.','家用电器让生活更轻松。'] },
            { english:'arbitrary', phoneticUK:'/ˈɑːbɪtrəri/', phoneticUS:'/ˈɑːrbɪtreri/', meanings:['adj.任意的','adj.武断的'], etymology:'源自拉丁语 arbitrarius（仲裁的）', sentences:['The decision seemed arbitrary and unfair.','这个决定似乎武断且不公平。'] },
            { english:'articulate', phoneticUK:'/ɑːˈtɪkjuleɪt/', phoneticUS:'/ɑːrˈtɪkjuleɪt/', meanings:['v.清晰表达','adj.口齿清晰的'], etymology:'源自拉丁语 articulare（分成关节）', sentences:['She articulated her vision clearly.','她清晰地表达了她的愿景。'] },
            { english:'ascertain', phoneticUK:'/ˌæsəˈteɪn/', phoneticUS:'/ˌæsərˈteɪn/', meanings:['v.查明','v.确定'], etymology:'源自古法语 acertener（使确定）', sentences:['We need to ascertain the facts first.','我们需要先查明事实。'] },
            { english:'aspire', phoneticUK:'/əˈspaɪər/', phoneticUS:'/əˈspaɪər/', meanings:['v.渴望','v.有志于'], etymology:'源自拉丁语 aspirare（向往）', sentences:['She aspires to become a surgeon.','她渴望成为一名外科医生。'] },
            { english:'assert', phoneticUK:'/əˈsɜːt/', phoneticUS:'/əˈsɜːrt/', meanings:['v.断言','v.坚持主张','v.维护'], etymology:'源自拉丁语 asserere（宣称）', sentences:['He asserted his innocence in court.','他在法庭上坚持自己是无辜的。'] },
            { english:'assimilate', phoneticUK:'/əˈsɪmɪleɪt/', phoneticUS:'/əˈsɪmɪleɪt/', meanings:['v.吸收','v.同化'], etymology:'源自拉丁语 assimilare（使相似）', sentences:['Immigrants gradually assimilate into society.','移民逐渐融入社会。'] },
            { english:'attribute', phoneticUK:'/ˈætrɪbjuːt/', phoneticUS:'/ˈætrɪbjuːt/', meanings:['v.归因于','n.属性','n.特征'], etymology:'源自拉丁语 attribuere（归于）', sentences:['She attributes her success to perseverance.','她把成功归功于毅力。'] },
            { english:'augment', phoneticUK:'/ɔːɡˈment/', phoneticUS:'/ɔːɡˈment/', meanings:['v.增加','v.扩大'], etymology:'源自拉丁语 augmentare（增加）', sentences:['He augmented his income with freelance work.','他通过自由职业增加了收入。'] },
            { english:'autonomous', phoneticUK:'/ɔːˈtɒnəməs/', phoneticUS:'/ɔːˈtɑːnəməs/', meanings:['adj.自治的','adj.自主的'], etymology:'源自希腊语 autonomos（自我管理的）', sentences:['Each department operates autonomously.','每个部门自主运作。'] },
            { english:'avail', phoneticUK:'/əˈveɪl/', phoneticUS:'/əˈveɪl/', meanings:['v.有用','n.效用','n.利益'], etymology:'源自古法语 a + valoir（有价值）', sentences:['All efforts were of no avail.','一切努力都徒劳无功。'] },
            { english:'baffle', phoneticUK:'/ˈbæfl/', phoneticUS:'/ˈbæfl/', meanings:['v.使困惑','v.难倒'], etymology:'词源不明，可能源自苏格兰语', sentences:['The mystery continues to baffle detectives.','这个谜团仍然困扰着侦探们。'] },
            { english:'barren', phoneticUK:'/ˈbærən/', phoneticUS:'/ˈbærən/', meanings:['adj.贫瘠的','adj.不结果实的'], etymology:'源自古法语 baraigne（不育的）', sentences:['Nothing grows on this barren land.','这片贫瘠的土地上什么都不长。'] },
            { english:'beforehand', phoneticUK:'/bɪˈfɔːhænd/', phoneticUS:'/bɪˈfɔːrhænd/', meanings:['adv.事先','adv.预先'], etymology:'before + hand（提前）', sentences:['Please let me know beforehand.','请提前告诉我。'] },
            { english:'bewilder', phoneticUK:'/bɪˈwɪldər/', phoneticUS:'/bɪˈwɪldər/', meanings:['v.使迷惑','v.使困惑'], etymology:'be- + wilder（使迷失在荒野）', sentences:['The complex instructions bewildered everyone.','复杂的说明让所有人都困惑了。'] },
            { english:'bias', phoneticUK:'/ˈbaɪəs/', phoneticUS:'/ˈbaɪəs/', meanings:['n.偏见','n.偏向','v.使有偏见'], etymology:'源自法语 biais（倾斜）', sentences:['The judge must be free from bias.','法官必须没有偏见。'] },
            { english:'blunt', phoneticUK:'/blʌnt/', phoneticUS:'/blʌnt/', meanings:['adj.钝的','adj.直言不讳的'], etymology:'可能源自古诺尔斯语 blunda', sentences:['To be blunt, your performance is unsatisfactory.','坦白说，你的表现不令人满意。'] },
            { english:'boom', phoneticUK:'/buːm/', phoneticUS:'/buːm/', meanings:['n.繁荣','v.迅速发展','n.轰鸣'], etymology:'拟声词（模仿爆炸声）', sentences:['The tech industry experienced a boom.','科技行业经历了繁荣期。'] },
            { english:'boycott', phoneticUK:'/ˈbɔɪkɒt/', phoneticUS:'/ˈbɔɪkɑːt/', meanings:['v.抵制','n.联合抵制'], etymology:'源自人名 Charles Boycott（遭抵制的土地经纪人）', sentences:['They decided to boycott the products.','他们决定抵制这些产品。'] },
            { english:'breach', phoneticUK:'/briːtʃ/', phoneticUS:'/briːtʃ/', meanings:['n.违反','n.缺口','v.打破'], etymology:'源自古英语 brec（破裂）', sentences:['This is a breach of contract.','这违反了合同。'] },
            { english:'brisk', phoneticUK:'/brɪsk/', phoneticUS:'/brɪsk/', meanings:['adj.轻快的','adj.兴隆的'], etymology:'可能源自威尔士语 brysg（快速）', sentences:['Business is brisk this season.','这个季节生意兴隆。'] },
            { english:'brittle', phoneticUK:'/ˈbrɪtl/', phoneticUS:'/ˈbrɪtl/', meanings:['adj.易碎的','adj.脆弱的'], etymology:'源自古英语 breotan（打破）', sentences:['Old bones become brittle and fragile.','老骨头变得易碎脆弱。'] },
            { english:'bruise', phoneticUK:'/bruːz/', phoneticUS:'/bruːz/', meanings:['n.瘀伤','v.使青肿'], etymology:'源自古英语 brysan（压碎）', sentences:['He had a bruise on his arm.','他手臂上有一块瘀伤。'] },
            { english:'brutal', phoneticUK:'/ˈbruːtl/', phoneticUS:'/ˈbruːtl/', meanings:['adj.残忍的','adj.野蛮的'], etymology:'源自拉丁语 brutus（愚钝的、野蛮的）', sentences:['The murder was particularly brutal.','这起谋杀特别残忍。'] },
            { english:'bureaucracy', phoneticUK:'/bjʊəˈrɒkrəsi/', phoneticUS:'/bjʊˈrɑːkrəsi/', meanings:['n.官僚机构','n.官僚主义'], etymology:'源自法语 bureau（办公室）+ 希腊语 kratos（权力）', sentences:['The company is bogged down by bureaucracy.','公司被官僚主义拖累。'] },
            { english:'bypass', phoneticUK:'/ˈbaɪpɑːs/', phoneticUS:'/ˈbaɪpæs/', meanings:['v.绕过','n.旁路','n.分流术'], etymology:'by + pass（从旁边经过）', sentences:['They found a way to bypass the regulations.','他们找到了规避规定的方法。'] },
            { english:'catastrophe', phoneticUK:'/kəˈtæstrəfi/', phoneticUS:'/kəˈtæstrəfi/', meanings:['n.灾难','n.大祸'], etymology:'源自希腊语 katastrophe（翻转、毁灭）', sentences:['The earthquake was a national catastrophe.','那场地震是一场国家灾难。'] },
            { english:'cater', phoneticUK:'/ˈkeɪtər/', phoneticUS:'/ˈkeɪtər/', meanings:['v.满足需求','v.提供餐饮'], etymology:'源自拉丁语 accaptare（获取）', sentences:['The hotel caters to business travelers.','这家酒店满足商务旅客的需求。'] },
            { english:'caution', phoneticUK:'/ˈkɔːʃn/', phoneticUS:'/ˈkɔːʃn/', meanings:['n.谨慎','n.警告','v.告诫'], etymology:'源自拉丁语 cautio（小心）', sentences:['Proceed with caution on icy roads.','在结冰路面上谨慎行驶。'] },
            { english:'cease', phoneticUK:'/siːs/', phoneticUS:'/siːs/', meanings:['v.停止','v.终止'], etymology:'源自拉丁语 cessare（停止）', sentences:['The factory ceased operations last year.','工厂去年停产了。'] },
            { english:'chronic', phoneticUK:'/ˈkrɒnɪk/', phoneticUS:'/ˈkrɑːnɪk/', meanings:['adj.慢性的','adj.长期的'], etymology:'源自希腊语 khronikos（时间的）', sentences:['She suffers from chronic back pain.','她患有慢性背痛。'] },
            { english:'circulate', phoneticUK:'/ˈsɜːkjəleɪt/', phoneticUS:'/ˈsɜːrkjəleɪt/', meanings:['v.循环','v.流通','v.传播'], etymology:'源自拉丁语 circulare（形成圆圈）', sentences:['Rumors began to circulate about the merger.','关于合并的谣言开始流传。'] },
            { english:'cite', phoneticUK:'/saɪt/', phoneticUS:'/saɪt/', meanings:['v.引用','v.传讯'], etymology:'源自拉丁语 citare（召唤、引用）', sentences:['She cited several studies to support her argument.','她引用了多项研究来支持她的论点。'] },
            { english:'clash', phoneticUK:'/klæʃ/', phoneticUS:'/klæʃ/', meanings:['n.冲突','v.发生冲突','v.不协调'], etymology:'拟声词', sentences:['The demonstration led to a clash with police.','示威导致与警方发生冲突。'] },
            { english:'cling', phoneticUK:'/klɪŋ/', phoneticUS:'/klɪŋ/', meanings:['v.紧紧抓住','v.坚持','v.黏着'], etymology:'源自古英语 clingan（黏附）', sentences:['The child clung to her mothers hand.','孩子紧紧抓住妈妈的手。'] },
            { english:'coincide', phoneticUK:'/ˌkəʊɪnˈsaɪd/', phoneticUS:'/ˌkoʊɪnˈsaɪd/', meanings:['v.同时发生','v.一致'], etymology:'源自拉丁语 coincidere（同时发生）', sentences:['The festival coincides with her birthday.','节日恰逢她的生日。'] },
            { english:'collaborate', phoneticUK:'/kəˈlæbəreɪt/', phoneticUS:'/kəˈlæbəreɪt/', meanings:['v.合作','v.协作','v.通敌'], etymology:'源自拉丁语 collaborare（共同劳动）', sentences:['The two companies collaborated on the project.','两家公司在这个项目上合作。'] },
            { english:'collapse', phoneticUK:'/kəˈlæps/', phoneticUS:'/kəˈlæps/', meanings:['v.倒塌','v.崩溃','n.暴跌'], etymology:'源自拉丁语 collabi（一起倒塌）', sentences:['The building collapsed during the earthquake.','建筑在地震中倒塌了。'] },
            { english:'commemorate', phoneticUK:'/kəˈmeməreɪt/', phoneticUS:'/kəˈmeməreɪt/', meanings:['v.纪念','v.庆祝'], etymology:'源自拉丁语 commemorare（回忆）', sentences:['A statue was built to commemorate the hero.','建了一座雕像来纪念这位英雄。'] },
            { english:'commence', phoneticUK:'/kəˈmens/', phoneticUS:'/kəˈmens/', meanings:['v.开始','v.着手'], etymology:'源自拉丁语 cominitiare（开始）', sentences:['The ceremony will commence at noon.','仪式将在中午开始。'] },
            { english:'commodity', phoneticUK:'/kəˈmɒdəti/', phoneticUS:'/kəˈmɑːdəti/', meanings:['n.商品','n.日用品'], etymology:'源自拉丁语 commoditas（便利、合适）', sentences:['Oil is one of the most traded commodities.','石油是交易量最大的商品之一。'] },
            { english:'compact', phoneticUK:'/kəmˈpækt/', phoneticUS:'/kəmˈpækt/', meanings:['adj.紧凑的','n.协议','v.压紧'], etymology:'源自拉丁语 compactus（紧密的）', sentences:['The apartment is small but compact.','公寓虽小但布局紧凑。'] },
            { english:'comparable', phoneticUK:'/ˈkɒmpərəbl/', phoneticUS:'/ˈkɑːmpərəbl/', meanings:['adj.可比较的','adj.类似的'], etymology:'源自拉丁语 comparabilis', sentences:['The two situations are not comparable.','这两种情况不可比较。'] },
            { english:'compel', phoneticUK:'/kəmˈpel/', phoneticUS:'/kəmˈpel/', meanings:['v.强迫','v.迫使'], etymology:'源自拉丁语 compellere（驱赶）', sentences:['The law compels employers to provide insurance.','法律强制雇主提供保险。'] },
            { english:'compensate', phoneticUK:'/ˈkɒmpenseɪt/', phoneticUS:'/ˈkɑːmpenseɪt/', meanings:['v.补偿','v.赔偿'], etymology:'源自拉丁语 compensare（平衡）', sentences:['Nothing can compensate for the loss of a loved one.','什么也补偿不了失去亲人的痛苦。'] },
            { english:'compile', phoneticUK:'/kəmˈpaɪl/', phoneticUS:'/kəmˈpaɪl/', meanings:['v.汇编','v.编译'], etymology:'源自拉丁语 compilare（掠夺→收集）', sentences:['She compiled a list of useful resources.','她汇编了一份有用资源清单。'] },
            { english:'comply', phoneticUK:'/kəmˈplaɪ/', phoneticUS:'/kəmˈplaɪ/', meanings:['v.遵守','v.遵从'], etymology:'源自拉丁语 complere（完成→满足）', sentences:['All employees must comply with safety rules.','所有员工必须遵守安全规定。'] },
            { english:'comprehend', phoneticUK:'/ˌkɒmprɪˈhend/', phoneticUS:'/ˌkɑːmprɪˈhend/', meanings:['v.理解','v.包含'], etymology:'源自拉丁语 comprehendere（抓住、理解）', sentences:['The concept is difficult to comprehend.','这个概念很难理解。'] },
            { english:'compromise', phoneticUK:'/ˈkɒmprəmaɪz/', phoneticUS:'/ˈkɑːmprəmaɪz/', meanings:['n.妥协','v.让步','v.危及'], etymology:'源自拉丁语 compromittere（共同承诺）', sentences:['A successful marriage requires compromise.','成功的婚姻需要妥协。'] },
            { english:'conceive', phoneticUK:'/kənˈsiːv/', phoneticUS:'/kənˈsiːv/', meanings:['v.构想','v.怀孕','v.认为'], etymology:'源自拉丁语 concipere（接受、构思）', sentences:['He conceived the idea during a meeting.','他在会议期间想出了这个主意。'] },
            { english:'condemn', phoneticUK:'/kənˈdem/', phoneticUS:'/kənˈdem/', meanings:['v.谴责','v.判刑'], etymology:'源自拉丁语 condemnare（定罪）', sentences:['The government condemned the attack.','政府谴责了这次袭击。'] },
            { english:'confer', phoneticUK:'/kənˈfɜːr/', phoneticUS:'/kənˈfɜːr/', meanings:['v.授予','v.商议'], etymology:'源自拉丁语 conferre（带来、商议）', sentences:['The university conferred an honorary degree on her.','大学授予她荣誉学位。'] },
            { english:'confidential', phoneticUK:'/ˌkɒnfɪˈdenʃl/', phoneticUS:'/ˌkɑːnfɪˈdenʃl/', meanings:['adj.机密的','adj.秘密的'], etymology:'源自拉丁语 confidentia（信任）', sentences:['This document is strictly confidential.','这份文件是严格保密的。'] },
            { english:'conform', phoneticUK:'/kənˈfɔːm/', phoneticUS:'/kənˈfɔːrm/', meanings:['v.遵守','v.符合','v.一致'], etymology:'源自拉丁语 conformare（塑造一致）', sentences:['The product conforms to safety standards.','产品符合安全标准。'] },
            { english:'confront', phoneticUK:'/kənˈfrʌnt/', phoneticUS:'/kənˈfrʌnt/', meanings:['v.面对','v.对抗','v.正视'], etymology:'源自拉丁语 confrontare（面对）', sentences:['You must confront your fears.','你必须正视你的恐惧。'] },
            { english:'conscientious', phoneticUK:'/ˌkɒnʃiˈenʃəs/', phoneticUS:'/ˌkɑːnʃiˈenʃəs/', meanings:['adj.认真的','adj.尽责的'], etymology:'源自拉丁语 conscientia（良心）', sentences:['She is a conscientious worker.','她是一个认真尽责的员工。'] },
            { english:'consensus', phoneticUK:'/kənˈsensəs/', phoneticUS:'/kənˈsensəs/', meanings:['n.共识','n.一致意见'], etymology:'源自拉丁语 consensus（同意）', sentences:['The team reached a consensus on the plan.','团队就计划达成共识。'] },
            { english:'consolidate', phoneticUK:'/kənˈsɒlɪdeɪt/', phoneticUS:'/kənˈsɑːlɪdeɪt/', meanings:['v.巩固','v.合并'], etymology:'源自拉丁语 consolidare（使坚固）', sentences:['The company consolidated its market position.','公司巩固了其市场地位。'] },
            { english:'conspicuous', phoneticUK:'/kənˈspɪkjuəs/', phoneticUS:'/kənˈspɪkjuəs/', meanings:['adj.显眼的','adj.引人注目的'], etymology:'源自拉丁语 conspicuus（可见的）', sentences:['The red car was conspicuous among the crowd.','那辆红色汽车在人群中很显眼。'] },
            { english:'constitute', phoneticUK:'/ˈkɒnstɪtjuːt/', phoneticUS:'/ˈkɑːnstɪtuːt/', meanings:['v.构成','v.成立'], etymology:'源自拉丁语 constituere（建立）', sentences:['Women constitute 60% of the workforce.','女性占劳动力的60%。'] },
            { english:'constrain', phoneticUK:'/kənˈstreɪn/', phoneticUS:'/kənˈstreɪn/', meanings:['v.限制','v.约束','v.强迫'], etymology:'源自拉丁语 constringere（绑紧）', sentences:['Financial constraints limited our options.','财务限制约束了我们的选择。'] },
            { english:'contaminate', phoneticUK:'/kənˈtæmɪneɪt/', phoneticUS:'/kənˈtæmɪneɪt/', meanings:['v.污染','v.玷污'], etymology:'源自拉丁语 contaminare（污染）', sentences:['The water supply was contaminated by chemicals.','供水被化学物质污染了。'] },
            { english:'contemplate', phoneticUK:'/ˈkɒntəmpleɪt/', phoneticUS:'/ˈkɑːntəmpleɪt/', meanings:['v.沉思','v.考虑','v.凝视'], etymology:'源自拉丁语 contemplari（观察）', sentences:['She contemplated changing her career.','她考虑改变职业。'] },
            { english:'contend', phoneticUK:'/kənˈtend/', phoneticUS:'/kənˈtend/', meanings:['v.竞争','v.主张'], etymology:'源自拉丁语 contendere（斗争）', sentences:['Several teams contend for the championship.','几支队伍争夺冠军。'] },
            { english:'contradict', phoneticUK:'/ˌkɒntrəˈdɪkt/', phoneticUS:'/ˌkɑːntrəˈdɪkt/', meanings:['v.反驳','v.与…矛盾'], etymology:'源自拉丁语 contradicere（反驳）', sentences:['The two reports contradict each other.','这两份报告互相矛盾。'] },
            { english:'controversy', phoneticUK:'/ˈkɒntrəvɜːsi/', phoneticUS:'/ˈkɑːntrəvɜːrsi/', meanings:['n.争议','n.争论'], etymology:'源自拉丁语 controversia（争论）', sentences:['The decision sparked a heated controversy.','这个决定引发了激烈争议。'] },
            { english:'convene', phoneticUK:'/kənˈviːn/', phoneticUS:'/kənˈviːn/', meanings:['v.召集','v.召开'], etymology:'源自拉丁语 convenire（聚集）', sentences:['The committee will convene next Monday.','委员会将于下周一召开会议。'] },
            { english:'converge', phoneticUK:'/kənˈvɜːdʒ/', phoneticUS:'/kənˈvɜːrdʒ/', meanings:['v.汇聚','v.趋同'], etymology:'源自拉丁语 convergere（倾向一处）', sentences:['Fans converged on the stadium.','粉丝们汇聚到体育场。'] },
            { english:'convict', phoneticUK:'/kənˈvɪkt/', phoneticUS:'/kənˈvɪkt/', meanings:['v.定罪','n.罪犯'], etymology:'源自拉丁语 convincere（证明有罪）', sentences:['He was convicted of fraud.','他被判欺诈罪。'] },
            { english:'coordinate', phoneticUK:'/kəʊˈɔːdɪneɪt/', phoneticUS:'/koʊˈɔːrdɪneɪt/', meanings:['v.协调','n.坐标'], etymology:'源自拉丁语 coordinare（排序）', sentences:['We need to coordinate our efforts.','我们需要协调我们的努力。'] },
            { english:'correlate', phoneticUK:'/ˈkɒrəleɪt/', phoneticUS:'/ˈkɔːrəleɪt/', meanings:['v.关联','v.相关'], etymology:'源自拉丁语 correlatio', sentences:['Poverty is closely correlated with crime.','贫困与犯罪密切相关。'] },
            { english:'corrode', phoneticUK:'/kəˈrəʊd/', phoneticUS:'/kəˈroʊd/', meanings:['v.腐蚀','v.侵蚀'], etymology:'源自拉丁语 corrodere（咬碎）', sentences:['Salt water corrodes metal.','盐水会腐蚀金属。'] },
            { english:'counsel', phoneticUK:'/ˈkaʊnsl/', phoneticUS:'/ˈkaʊnsl/', meanings:['n.忠告','n.律师','v.建议'], etymology:'源自拉丁语 consilium（建议）', sentences:['She sought legal counsel.','她寻求了法律咨询。'] },
            { english:'counterpart', phoneticUK:'/ˈkaʊntəpɑːt/', phoneticUS:'/ˈkaʊntərpɑːrt/', meanings:['n.对应的人或物','n.职务相当的人'], etymology:'counter + part', sentences:['The CEO met with his Chinese counterpart.','CEO与他的中国同行会面。'] },
            { english:'crucial', phoneticUK:'/ˈkruːʃl/', phoneticUS:'/ˈkruːʃl/', meanings:['adj.关键的','adj.至关重要的'], etymology:'源自拉丁语 crux（十字架→关键）', sentences:['This is a crucial moment in history.','这是历史的关键时刻。'] },
            { english:'crude', phoneticUK:'/kruːd/', phoneticUS:'/kruːd/', meanings:['adj.粗糙的','adj.天然的'], etymology:'源自拉丁语 crudus（生的、未加工的）', sentences:['Crude oil prices have fallen.','原油价格下跌了。'] }
        ]
    },
    // 考研词汇闪过
    kaoyanShanGuo: {
        id: 'kaoyanShanGuo',
        name: '考研词汇闪过',
        emoji: '📒',
        color: 'orange',
        description: '高频考研词汇快速突破',
        words: [
            { english:'administer', phoneticUK:'/ədˈmɪnɪstər/', phoneticUS:'/ədˈmɪnɪstər/', meanings:['v.管理','v.执行','v.给予'], etymology:'源自拉丁语 administrare（服务管理）', sentences:['The government administers the national health system.','政府管理国家医疗系统。'] },
            { english:'adolescent', phoneticUK:'/ˌædəˈlesnt/', phoneticUS:'/ˌædəˈlesnt/', meanings:['n.青少年','adj.青春期的'], etymology:'源自拉丁语 adolescere（成长）', sentences:['Adolescent mental health deserves more attention.','青少年心理健康值得更多关注。'] },
            { english:'adopt', phoneticUK:'/əˈdɒpt/', phoneticUS:'/əˈdɑːpt/', meanings:['v.采用','v.收养','v.正式通过'], etymology:'源自拉丁语 adoptare（选择）', sentences:['The committee adopted the proposal unanimously.','委员会一致通过了这项提案。'] },
            { english:'adore', phoneticUK:'/əˈdɔːr/', phoneticUS:'/əˈdɔːr/', meanings:['v.崇拜','v.非常喜爱'], etymology:'源自拉丁语 adorare（向…祈祷）', sentences:['She absolutely adores her newborn baby.','她非常喜爱她刚出生的宝宝。'] },
            { english:'adverse', phoneticUK:'/ˈædvɜːs/', phoneticUS:'/ˈædvɜːrs/', meanings:['adj.不利的','adj.相反的'], etymology:'源自拉丁语 adversus（转向的）', sentences:['Adverse weather conditions delayed the flight.','恶劣的天气条件延误了航班。'] },
            { english:'advocate', phoneticUK:'/ˈædvəkət/', phoneticUS:'/ˈædvəkət/', meanings:['v.提倡','n.倡导者'], etymology:'源自拉丁语 advocare（召唤帮助）', sentences:['He has always advocated for equal rights.','他一直倡导平等权利。'] },
            { english:'aesthetic', phoneticUK:'/iːsˈθetɪk/', phoneticUS:'/esˈθetɪk/', meanings:['adj.美学的','adj.审美的'], etymology:'源自希腊语 aisthetikos（感知的）', sentences:['The building combines function with aesthetic appeal.','这座建筑兼具功能与美感。'] },
            { english:'affection', phoneticUK:'/əˈfekʃn/', phoneticUS:'/əˈfekʃn/', meanings:['n.喜爱','n.钟爱','n.感情'], etymology:'源自拉丁语 affectio（影响感情）', sentences:['The teacher showed genuine affection for her students.','老师对学生们流露出真挚的关爱。'] },
            { english:'affiliate', phoneticUK:'/əˈfɪlieɪt/', phoneticUS:'/əˈfɪlieɪt/', meanings:['v.使隶属','n.附属机构'], etymology:'源自拉丁语 affiliare（收养为子）', sentences:['The hospital is affiliated with the university.','这家医院附属于该大学。'] },
            { english:'affirm', phoneticUK:'/əˈfɜːm/', phoneticUS:'/əˈfɜːrm/', meanings:['v.肯定','v.确认','v.断言'], etymology:'源自拉丁语 affirmare（使坚定）', sentences:['The court affirmed the lower court ruling.','法院维持了下级法院的判决。'] },
            { english:'afflict', phoneticUK:'/əˈflɪkt/', phoneticUS:'/əˈflɪkt/', meanings:['v.折磨','v.使痛苦'], etymology:'源自拉丁语 affligere（打击折磨）', sentences:['The region is afflicted by severe drought.','该地区遭受严重干旱。'] },
            { english:'aggravate', phoneticUK:'/ˈæɡrəveɪt/', phoneticUS:'/ˈæɡrəveɪt/', meanings:['v.加重','v.使恶化','v.激怒'], etymology:'源自拉丁语 aggravare（使更重）', sentences:['Smoking aggravates respiratory problems.','吸烟会加重呼吸系统问题。'] },
            { english:'aggregate', phoneticUK:'/ˈæɡrɪɡət/', phoneticUS:'/ˈæɡrɪɡət/', meanings:['n.总计','v.聚集','adj.总的'], etymology:'源自拉丁语 aggregare（聚集到一起）', sentences:['The aggregate cost exceeded our budget.','总成本超出了我们的预算。'] },
            { english:'agitate', phoneticUK:'/ˈædʒɪteɪt/', phoneticUS:'/ˈædʒɪteɪt/', meanings:['v.煽动','v.搅动','v.使不安'], etymology:'源自拉丁语 agitare（反复驱动）', sentences:['The protesters agitated for political reform.','抗议者鼓动政治改革。'] },
            { english:'alienate', phoneticUK:'/ˈeɪliəneɪt/', phoneticUS:'/ˈeɪliəneɪt/', meanings:['v.疏远','v.使格格不入'], etymology:'源自拉丁语 alienare（使陌生）', sentences:['His arrogant behavior alienated his colleagues.','他傲慢的行为疏远了同事。'] },
            { english:'allege', phoneticUK:'/əˈledʒ/', phoneticUS:'/əˈledʒ/', meanings:['v.断言','v.声称','v.指控'], etymology:'源自拉丁语 allegare（提出陈述）', sentences:['The plaintiff alleges that the contract was breached.','原告声称合同被违反了。'] },
            { english:'alleviate', phoneticUK:'/əˈliːvieɪt/', phoneticUS:'/əˈliːvieɪt/', meanings:['v.减轻','v.缓和'], etymology:'源自拉丁语 alleviare（使变轻）', sentences:['This medicine can alleviate the pain.','这种药可以减轻疼痛。'] },
            { english:'allocate', phoneticUK:'/ˈæləkeɪt/', phoneticUS:'/ˈæləkeɪt/', meanings:['v.分配','v.拨出'], etymology:'源自拉丁语 allocare（放置分配）', sentences:['The government allocated funds for education.','政府为教育拨出资金。'] },
            { english:'alter', phoneticUK:'/ˈɔːltər/', phoneticUS:'/ˈɔːltər/', meanings:['v.改变','v.修改'], etymology:'源自拉丁语 alter（另一个）', sentences:['Nothing can alter my decision now.','现在没有什么能改变我的决定了。'] },
            { english:'alternate', phoneticUK:'/ˈɔːltəneɪt/', phoneticUS:'/ˈɔːltərneɪt/', meanings:['v.交替','adj.轮流的'], etymology:'源自拉丁语 alternare（交替）', sentences:['We alternate shifts every week.','我们每周轮流换班。'] },
            { english:'ambiguous', phoneticUK:'/æmˈbɪɡjuəs/', phoneticUS:'/æmˈbɪɡjuəs/', meanings:['adj.模棱两可的','adj.含糊的'], etymology:'源自拉丁语 ambiguus（含糊的）', sentences:['The answer was deliberately ambiguous.','答案故意含糊其辞。'] },
            { english:'amend', phoneticUK:'/əˈmend/', phoneticUS:'/əˈmend/', meanings:['v.修改','v.改进'], etymology:'源自拉丁语 emendare（修正）', sentences:['The law needs to be amended.','这项法律需要修改。'] },
            { english:'analogy', phoneticUK:'/əˈnælədʒi/', phoneticUS:'/əˈnælədʒi/', meanings:['n.类比','n.相似之处'], etymology:'源自希腊语 analogia（比例）', sentences:['She drew an analogy between life and a journey.','她把人生比作旅程。'] },
            { english:'anonymous', phoneticUK:'/əˈnɒnɪməs/', phoneticUS:'/əˈnɑːnɪməs/', meanings:['adj.匿名的','adj.无名的'], etymology:'源自希腊语 anonymos（无名的）', sentences:['The donation was made by an anonymous benefactor.','捐款来自一位匿名捐助者。'] },
            { english:'apparatus', phoneticUK:'/ˌæpəˈreɪtəs/', phoneticUS:'/ˌæpəˈrætəs/', meanings:['n.仪器','n.机构'], etymology:'源自拉丁语 apparatus（装备）', sentences:['The laboratory is equipped with modern apparatus.','实验室配备有现代仪器。'] },
            { english:'appraisal', phoneticUK:'/əˈpreɪzl/', phoneticUS:'/əˈpreɪzl/', meanings:['n.评估','n.评价'], etymology:'源自 appraise + -al', sentences:['We need an honest appraisal of the risks.','我们需要对风险做诚实评估。'] },
            { english:'arbitrary', phoneticUK:'/ˈɑːbɪtrəri/', phoneticUS:'/ˈɑːrbɪtreri/', meanings:['adj.武断的','adj.任意的'], etymology:'源自拉丁语 arbitrarius（仲裁的）', sentences:['The selection process seemed arbitrary.','选拔过程似乎很武断。'] },
            { english:'articulate', phoneticUK:'/ɑːˈtɪkjuleɪt/', phoneticUS:'/ɑːrˈtɪkjuleɪt/', meanings:['v.清晰表达','adj.口齿清晰的'], etymology:'源自拉丁语 articulare（清晰发音）', sentences:['She articulated her concerns to the board.','她向董事会清晰表达了她的担忧。'] },
            { english:'ascertain', phoneticUK:'/ˌæsəˈteɪn/', phoneticUS:'/ˌæsərˈteɪn/', meanings:['v.查明','v.确定'], etymology:'源自古法语 acertener（使确定）', sentences:['We must ascertain the facts before deciding.','我们必须先查明事实再做决定。'] },
            { english:'aspire', phoneticUK:'/əˈspaɪər/', phoneticUS:'/əˈspaɪər/', meanings:['v.渴望','v.有志于'], etymology:'源自拉丁语 aspirare（向往）', sentences:['Many students aspire to study abroad.','许多学生渴望出国留学。'] },
            { english:'assert', phoneticUK:'/əˈsɜːt/', phoneticUS:'/əˈsɜːrt/', meanings:['v.断言','v.坚持主张'], etymology:'源自拉丁语 asserere（宣称）', sentences:['She asserted her right to speak.','她坚持自己发言的权利。'] },
            { english:'assimilate', phoneticUK:'/əˈsɪmɪleɪt/', phoneticUS:'/əˈsɪmɪleɪt/', meanings:['v.吸收','v.同化','v.融入'], etymology:'源自拉丁语 assimilare（使相似）', sentences:['New ideas are quickly assimilated in this field.','新思想在这个领域被迅速吸收。'] },
            { english:'attain', phoneticUK:'/əˈteɪn/', phoneticUS:'/əˈteɪn/', meanings:['v.达到','v.获得'], etymology:'源自拉丁语 attingere（触及）', sentences:['She attained the highest score in her class.','她取得了全班最高分。'] },
            { english:'attribute', phoneticUK:'/ˈætrɪbjuːt/', phoneticUS:'/ˈætrɪbjuːt/', meanings:['v.归因于','n.属性'], etymology:'源自拉丁语 attribuere（归于）', sentences:['He attributes his success to hard work and luck.','他把成功归因于勤奋和运气。'] },
            { english:'authentic', phoneticUK:'/ɔːˈθentɪk/', phoneticUS:'/ɔːˈθentɪk/', meanings:['adj.真正的','adj.可靠的'], etymology:'源自希腊语 authentikos（真实的）', sentences:['This restaurant serves authentic Italian food.','这家餐厅提供正宗意大利菜。'] },
            { english:'authorize', phoneticUK:'/ˈɔːθəraɪz/', phoneticUS:'/ˈɔːθəraɪz/', meanings:['v.授权','v.批准'], etymology:'源自拉丁语 auctorizare', sentences:['Only the director can authorize such expenses.','只有主任能批准这类开支。'] },
            { english:'avail', phoneticUK:'/əˈveɪl/', phoneticUS:'/əˈveɪl/', meanings:['v.有用','n.效用'], etymology:'源自古法语 a + valoir（有价值）', sentences:['He tried to fix it himself but to no avail.','他试图自己修理，但没有用。'] },
            { english:'avert', phoneticUK:'/əˈvɜːt/', phoneticUS:'/əˈvɜːrt/', meanings:['v.避免','v.转移目光'], etymology:'源自拉丁语 avertere（转开）', sentences:['Quick thinking averted a potential crisis.','快速思考避免了一场潜在危机。'] },
            { english:'baffle', phoneticUK:'/ˈbæfl/', phoneticUS:'/ˈbæfl/', meanings:['v.使困惑','v.难倒'], etymology:'可能源自苏格兰语', sentences:['The disappearance of the plane baffled investigators.','飞机的消失让调查人员困惑不已。'] },
            { english:'bankruptcy', phoneticUK:'/ˈbæŋkrʌptsi/', phoneticUS:'/ˈbæŋkrʌptsi/', meanings:['n.破产','n.倒闭'], etymology:'源自意大利语 banca rotta（破凳子→破产）', sentences:['The airline declared bankruptcy last year.','那家航空公司去年宣布破产。'] },
            { english:'barren', phoneticUK:'/ˈbærən/', phoneticUS:'/ˈbærən/', meanings:['adj.贫瘠的','adj.不育的'], etymology:'源自古法语 baraigne（不育的）', sentences:['The barren landscape stretched for miles.','贫瘠的景观绵延数英里。'] },
            { english:'beforehand', phoneticUK:'/bɪˈfɔːhænd/', phoneticUS:'/bɪˈfɔːrhænd/', meanings:['adv.事先','adv.预先'], etymology:'before + hand（提前）', sentences:['Please inform me beforehand if you cannot attend.','如果不能参加请提前通知我。'] },
            { english:'benevolent', phoneticUK:'/bəˈnevələnt/', phoneticUS:'/bəˈnevələnt/', meanings:['adj.仁慈的','adj.慈善的'], etymology:'源自拉丁语 benevolens（好心好意的）', sentences:['The benevolent donor gave millions to charity.','仁慈的捐赠者捐了数百万给慈善机构。'] },
            { english:'bewilder', phoneticUK:'/bɪˈwɪldər/', phoneticUS:'/bɪˈwɪldər/', meanings:['v.使迷惑','v.使困惑'], etymology:'be- + wilder（使迷失在荒野）', sentences:['The complicated map bewildered the tourists.','复杂的地图让游客困惑不已。'] },
            { english:'bias', phoneticUK:'/ˈbaɪəs/', phoneticUS:'/ˈbaɪəs/', meanings:['n.偏见','n.偏向'], etymology:'源自法语 biais（倾斜）', sentences:['The study was criticized for its gender bias.','这项研究因性别偏见受到批评。'] },
            { english:'bleak', phoneticUK:'/bliːk/', phoneticUS:'/bliːk/', meanings:['adj.荒凉的','adj.暗淡的'], etymology:'源自古诺尔斯语 bleikr（苍白的）', sentences:['The economic outlook remains bleak.','经济前景仍然暗淡。'] },
            { english:'blunder', phoneticUK:'/ˈblʌndər/', phoneticUS:'/ˈblʌndər/', meanings:['n.大错','v.犯大错'], etymology:'可能源自古诺尔斯语 blunda（打盹→疏忽）', sentences:['He made a costly blunder in the negotiation.','他在谈判中犯了一个代价高昂的错误。'] },
            { english:'boom', phoneticUK:'/buːm/', phoneticUS:'/buːm/', meanings:['n.繁荣','v.迅速发展'], etymology:'拟声词（模仿爆炸声）', sentences:['The construction industry is experiencing a boom.','建筑业正经历繁荣。'] },
            { english:'breach', phoneticUK:'/briːtʃ/', phoneticUS:'/briːtʃ/', meanings:['n.违反','n.缺口','v.打破'], etymology:'源自古英语 brec（破裂）', sentences:['Suing for breach of contract is an option.','起诉违约是一个选项。'] }
        ]
    }
};

// ==================== 全局状态管理 ====================
const APP_STATE = {
    currentBookId: 'zhongkao',        // 当前选中词书
    theme: 'light',                    // 当前主题
    currentTab: 'home',                // 当前页面标签
    // 学习会话
    learnQueue: [],                    // 学习队列（新词+复习词混合）
    learnIndex: 0,
    isLearning: false,
    learnMode: 'new',                  // 'new' | 'review'
    sessionNewCount: 0,
    sessionReviewCount: 0,
    // 测试
    testMode: 'en2cn',
    testQuestions: [],
    testIndex: 0,
    testCorrect: 0,
    testWrong: [],
    // 安装
    deferredPrompt: null,
};

// ==================== 数据存储 ====================
// 存储结构：
// wordbank_{bookId}: 该词书的单词数据（含学习状态）
// settings: 全局设置
// stats: 统计数据
// mistakes_{bookId}: 错题本
// checkins: 打卡记录

function loadData(key, defaultValue) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : defaultValue;
    } catch (e) {
        console.warn('数据读取失败:', key, e);
        return defaultValue;
    }
}

function saveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('数据保存失败:', key, e);
        alert('存储空间不足，请清理一些数据~ 🐱');
    }
}

// 初始化/获取词书单词数据
function getBookWords(bookId) {
    const key = 'wordbank_' + bookId;
    let data = loadData(key, null);
    if (!data) {
        // 首次加载：从内置数据初始化
        const builtin = BUILTIN_BOOKS[bookId];
        if (!builtin) return [];
        data = builtin.words.map((w, i) => ({
            id: bookId + '_' + i,
            english: w.english,
            phoneticUK: w.phoneticUK,
            phoneticUS: w.phoneticUS,
            meanings: w.meanings,
            etymology: w.etymology,
            sentences: w.sentences,
            // 学习状态字段
            status: 'new',              // 'new' | 'learning' | 'mastered' | 'fuzzy' | 'forgotten'
            reviewCount: 0,
            nextReviewDate: null,       // ISO日期字符串
            lastReviewDate: null,
            reviewInterval: 0,          // 当前复习间隔（天）
            isCustom: false,
        }));
        saveData(key, data);
    }
    return data;
}

// 保存词书单词数据
function saveBookWords(bookId, words) {
    saveData('wordbank_' + bookId, words);
}

// 获取当前词书单词
function getCurrentBookWords() {
    return getBookWords(APP_STATE.currentBookId);
}

// 获取设置
function getSettings() {
    return loadData('settings', {
        dailyNewWords: 10,
        dailyReviewWords: 20,
    });
}

// 保存设置
function saveSettingsData(settings) {
    saveData('settings', settings);
}

// 获取统计数据
function getStats() {
    return loadData('stats', {
        weeklyNew: {},       // { '2026-07-06': 5, ... }
        weeklyReview: {},    // { '2026-07-06': 10, ... }
        checkins: {},        // { '2026-07-06': true, ... }
        totalLearned: 0,
    });
}

function saveStats(stats) {
    saveData('stats', stats);
}

// 获取错题本
function getMistakes(bookId) {
    return loadData('mistakes_' + bookId, []);
}

function saveMistakes(bookId, mistakes) {
    saveData('mistakes_' + bookId, mistakes);
}

// ==================== 艾宾浩斯复习规则 ====================
// 遗忘 → 1天后复习 | 模糊 → 2天后复习 | 熟练 → 4→7→15天递增
function getNextInterval(status, currentInterval) {
    switch (status) {
        case 'forgotten': return 1;
        case 'fuzzy': return 2;
        case 'mastered':
            if (currentInterval <= 0) return 4;
            if (currentInterval === 4) return 7;
            if (currentInterval === 7) return 15;
            return currentInterval + 15;
        default: return 1;
    }
}

// ==================== 应用初始化 ====================
function initApp() {
    // 加载主题
    const savedTheme = loadData('theme', 'light');
    APP_STATE.theme = savedTheme;
    applyTheme(savedTheme);

    // 加载当前词书
    APP_STATE.currentBookId = loadData('currentBookId', 'zhongkao');

    // 注册 Service Worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js').catch(() => {});
    }

    // 初始化所有词书（确保内置数据已存入）
    Object.keys(BUILTIN_BOOKS).forEach(id => getBookWords(id));

    // 渲染所有页面
    renderHomePage();
    renderBooksPage();
    renderStatsPage();
    loadSettingsToUI();
    updateAllUI();

    // 检查每日任务完成状态
    checkDailyCompletion();

    // 处理PWA安装
    setupPWAInstall();

    // 第一次使用显示安装引导
    const hasVisited = loadData('hasVisited', false);
    if (!hasVisited) {
        setTimeout(() => showInstallPrompt(), 1500);
        saveData('hasVisited', true);
    }

    // 每日自动打卡
    autoCheckinToday();
}

// ==================== 页面导航 ====================
function switchTab(tabName) {
    APP_STATE.currentTab = tabName;

    // 更新页面显示
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById('page-' + tabName);
    if (targetPage) targetPage.classList.add('active');

    // 更新底部导航
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const activeNav = document.querySelector('.nav-item[data-tab="' + tabName + '"]');
    if (activeNav) activeNav.classList.add('active');

    // 切换到统计页时刷新图表
    if (tabName === 'stats') {
        setTimeout(renderWeeklyChart, 300);
        renderCalendarStrip();
    }

    // 隐藏学习浮层
    if (APP_STATE.isLearning) {
        closeLearn();
    }

    // 隐藏模态窗口
    closeWordForm();

    // 滚动到顶部
    const page = document.getElementById('page-' + tabName);
    if (page) page.scrollTop = 0;
}

// ==================== 主题管理 ====================
function setTheme(theme, btn) {
    APP_STATE.theme = theme;
    applyTheme(theme);
    saveData('theme', theme);

    // 更新按钮状态
    document.querySelectorAll('.btn-theme').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    // 更新主题按钮
    document.querySelectorAll('.btn-theme').forEach(b => {
        b.classList.remove('active');
        if (b.dataset.theme === theme) b.classList.add('active');
    });
}

// ==================== 首页渲染 ====================
function renderHomePage() {
    const settings = getSettings();
    document.getElementById('newTarget').textContent = settings.dailyNewWords;
    document.getElementById('reviewTarget').textContent = settings.dailyReviewWords;

    const book = BUILTIN_BOOKS[APP_STATE.currentBookId];
    document.getElementById('homeBookName').textContent = book ? book.name : '自定义词书';

    updateHomeTaskProgress();
}

function updateHomeTaskProgress() {
    const today = getTodayStr();
    const stats = getStats();
    const newDone = stats.weeklyNew[today] || 0;
    const reviewDone = stats.weeklyReview[today] || 0;
    const settings = getSettings();

    document.getElementById('newDone').textContent = newDone;
    document.getElementById('reviewDone').textContent = reviewDone;

    const totalTarget = settings.dailyNewWords + settings.dailyReviewWords;
    const totalDone = newDone + reviewDone;
    const percentage = totalTarget > 0 ? Math.min(100, Math.round((totalDone / totalTarget) * 100)) : 0;
    document.getElementById('taskProgressFill').style.width = percentage + '%';

    const badge = document.getElementById('taskBadge');
    if (percentage >= 100) {
        badge.textContent = '已完成';
        badge.classList.add('completed');
    } else {
        badge.textContent = totalDone > 0 ? '进行中' : '待完成';
        badge.classList.remove('completed');
    }
}

function checkDailyCompletion() {
    const today = getTodayStr();
    const stats = getStats();
    const settings = getSettings();
    const newDone = stats.weeklyNew[today] || 0;
    const reviewDone = stats.weeklyReview[today] || 0;
    const totalTarget = settings.dailyNewWords + settings.dailyReviewWords;
    const totalDone = newDone + reviewDone;

    // 如果今天已全部完成且之前没有弹过
    const lastCheckinDate = loadData('lastCheckinPopup', '');
    if (totalDone >= totalTarget && totalTarget > 0 && lastCheckinDate !== today) {
        // 显示打卡弹窗（延迟一点让页面先渲染）
        setTimeout(() => showCheckinPopup(newDone, reviewDone), 800);
        saveData('lastCheckinPopup', today);
    }
}

// ==================== 打卡弹窗 ====================
function showCheckinPopup(newCount, reviewCount) {
    document.getElementById('checkinMsg').textContent =
        '今天新学 ' + newCount + ' 个单词，复习 ' + reviewCount + ' 个单词~';
    document.getElementById('checkinStats').innerHTML =
        '<span>🆕 ' + newCount + '</span><span>🔄 ' + reviewCount + '</span>';
    document.getElementById('checkinOverlay').classList.add('show');
}

function closeCheckin() {
    document.getElementById('checkinOverlay').classList.remove('show');
}

// ==================== 学习系统 ====================
function startLearning() {
    const words = getCurrentBookWords();
    const settings = getSettings();
    const today = getTodayStr();
    const stats = getStats();
    const newDone = stats.weeklyNew[today] || 0;
    const reviewDone = stats.weeklyReview[today] || 0;

    const newRemaining = Math.max(0, settings.dailyNewWords - newDone);
    const reviewRemaining = Math.max(0, settings.dailyReviewWords - reviewDone);

    // 收集新词（status === 'new'）
    const newWords = words
        .filter(w => w.status === 'new')
        .slice(0, newRemaining);

    // 收集需复习的词（nextReviewDate <= 今天）
    const reviewWords = words
        .filter(w => {
            if (w.status === 'new') return false;
            if (!w.nextReviewDate) return true; // 首次复习
            return w.nextReviewDate <= today;
        })
        .sort((a, b) => {
            // 最需要复习的优先
            if (!a.nextReviewDate) return -1;
            if (!b.nextReviewDate) return 1;
            return a.nextReviewDate.localeCompare(b.nextReviewDate);
        })
        .slice(0, reviewRemaining);

    // 构建学习队列（新词在前，复习词在后）
    const queue = [
        ...newWords.map(w => ({ word: w, type: 'new' })),
        ...reviewWords.map(w => ({ word: w, type: 'review' })),
    ];

    if (queue.length === 0) {
        alert('🎉 今天的任务已完成！明天再来吧~');
        return;
    }

    APP_STATE.learnQueue = queue;
    APP_STATE.learnIndex = 0;
    APP_STATE.isLearning = true;
    APP_STATE.sessionNewCount = 0;
    APP_STATE.sessionReviewCount = 0;

    document.getElementById('learnOverlay').classList.add('show');
    showLearnWord(0);
}

function startReview() {
    const words = getCurrentBookWords();
    const today = getTodayStr();

    const reviewWords = words
        .filter(w => {
            if (w.status === 'new') return false;
            if (!w.nextReviewDate) return true;
            return w.nextReviewDate <= today;
        })
        .sort((a, b) => {
            if (!a.nextReviewDate) return -1;
            if (!b.nextReviewDate) return 1;
            return a.nextReviewDate.localeCompare(b.nextReviewDate);
        });

    if (reviewWords.length === 0) {
        alert('📭 当前没有需要复习的单词~');
        return;
    }

    const queue = reviewWords.map(w => ({ word: w, type: 'review' }));
    APP_STATE.learnQueue = queue;
    APP_STATE.learnIndex = 0;
    APP_STATE.isLearning = true;
    APP_STATE.sessionNewCount = 0;
    APP_STATE.sessionReviewCount = 0;

    document.getElementById('learnOverlay').classList.add('show');
    showLearnWord(0);
}

function showLearnWord(index) {
    if (index >= APP_STATE.learnQueue.length) {
        // 学习完成
        finishLearning();
        return;
    }

    APP_STATE.learnIndex = index;
    const item = APP_STATE.learnQueue[index];
    const word = item.word;

    // 更新计数器
    document.getElementById('learnCounter').textContent =
        (index + 1) + '/' + APP_STATE.learnQueue.length;
    document.getElementById('learnTypeBadge').textContent =
        item.type === 'new' ? '🆕 新学' : '🔄 复习';

    // 重置卡片翻转
    document.getElementById('flipCardInner').classList.remove('flipped');

    // 渲染卡片正面
    document.getElementById('cardWord').textContent = word.english;

    // 渲染卡片反面
    document.getElementById('cardWordBack').textContent = word.english;
    document.getElementById('cardPhoneticUK').textContent = '英 ' + (word.phoneticUK || '/—/');
    document.getElementById('cardPhoneticUS').textContent = '美 ' + (word.phoneticUS || '/—/');

    // 释义
    const meaningsHtml = word.meanings.map(m =>
        '<span class="meaning-item">' + escapeHtml(m) + '</span>'
    ).join('');
    document.getElementById('cardMeanings').innerHTML = meaningsHtml;

    // 词源
    document.getElementById('cardEtymology').textContent =
        '📖 ' + (word.etymology || '暂无词源信息');

    // 例句
    const sentencesHtml = word.sentences.map(s =>
        '<div class="sentence-item">' + escapeHtml(s) + '</div>'
    ).join('');
    document.getElementById('cardSentences').innerHTML = sentencesHtml;
}

function markWord(status) {
    const item = APP_STATE.learnQueue[APP_STATE.learnIndex];
    if (!item) return;

    const word = item.word;
    const words = getCurrentBookWords();
    const wordIndex = words.findIndex(w => w.id === word.id);
    if (wordIndex < 0) return;

    const today = getTodayStr();

    // 更新单词状态
    words[wordIndex].status = status;
    words[wordIndex].reviewCount = (words[wordIndex].reviewCount || 0) + 1;
    words[wordIndex].lastReviewDate = today;
    words[wordIndex].reviewInterval = getNextInterval(status, words[wordIndex].reviewInterval || 0);

    // 计算下次复习日期
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + words[wordIndex].reviewInterval);
    words[wordIndex].nextReviewDate = formatDate(nextDate);

    // 统计计数
    if (item.type === 'new') {
        APP_STATE.sessionNewCount++;
    } else {
        APP_STATE.sessionReviewCount++;
    }

    saveBookWords(APP_STATE.currentBookId, words);

    // 下一张卡片
    const nextIndex = APP_STATE.learnIndex + 1;
    if (nextIndex >= APP_STATE.learnQueue.length) {
        finishLearning();
    } else {
        showLearnWord(nextIndex);
    }
}

function finishLearning() {
    APP_STATE.isLearning = false;
    document.getElementById('learnOverlay').classList.remove('show');

    // 更新今日统计
    const today = getTodayStr();
    const stats = getStats();
    stats.weeklyNew[today] = (stats.weeklyNew[today] || 0) + APP_STATE.sessionNewCount;
    stats.weeklyReview[today] = (stats.weeklyReview[today] || 0) + APP_STATE.sessionReviewCount;
    stats.totalLearned = (stats.totalLearned || 0) + APP_STATE.sessionNewCount + APP_STATE.sessionReviewCount;
    stats.checkins[today] = true;
    saveStats(stats);

    // 更新UI
    updateHomeTaskProgress();
    renderHomePage();
    updateAllUI();

    // 检查是否完成今日任务
    setTimeout(() => checkDailyCompletion(), 600);

    // 震动反馈（如果支持）
    if (navigator.vibrate) {
        navigator.vibrate([50, 100, 50]);
    }
}

function closeLearn() {
    if (APP_STATE.isLearning && APP_STATE.learnIndex > 0) {
        if (!confirm('确定要退出学习吗？当前进度将会丢失~ 🐱')) return;
    }
    APP_STATE.isLearning = false;
    document.getElementById('learnOverlay').classList.remove('show');
}

// 卡片翻转
document.addEventListener('DOMContentLoaded', () => {
    const flipCard = document.getElementById('flipCard');
    if (flipCard) {
        flipCard.addEventListener('click', () => {
            const inner = document.getElementById('flipCardInner');
            inner.classList.toggle('flipped');
        });
    }
});

// 朗读单词
function speakWord() {
    const item = APP_STATE.learnQueue[APP_STATE.learnIndex];
    if (!item) return;
    const word = item.word.english;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
    }
}

// ==================== 词书管理页面 ====================
function renderBooksPage() {
    const currentId = APP_STATE.currentBookId;
    const words = getCurrentBookWords();

    // 当前词书信息
    const book = BUILTIN_BOOKS[currentId];
    document.getElementById('currentBookName').textContent = book ? book.name : '自定义词书';
    document.getElementById('currentBookCount').textContent = words.length;

    // 统计
    const mastered = words.filter(w => w.status === 'mastered').length;
    const learning = words.filter(w => w.status !== 'new' && w.status !== 'mastered').length;
    const newCount = words.filter(w => w.status === 'new').length;
    document.getElementById('cbMastered').textContent = mastered;
    document.getElementById('cbLearning').textContent = learning;
    document.getElementById('cbNew').textContent = newCount;

    // 内置词书列表
    const listEl = document.getElementById('builtinBookList');
    listEl.innerHTML = Object.values(BUILTIN_BOOKS).map(b => {
        const bw = getBookWords(b.id);
        const isActive = b.id === currentId;
        return `
            <div class="book-item ${isActive ? 'active' : ''}" onclick="selectBook('${b.id}')">
                <span class="book-emoji">${b.emoji}</span>
                <div class="book-info">
                    <h4>${b.name}</h4>
                    <p>${b.description} · ${bw.length} 词</p>
                </div>
                <span class="book-check">✅</span>
            </div>
        `;
    }).join('');

    // 自定义单词列表
    renderCustomWords();
}

function selectBook(bookId) {
    // 只有真正切换时才更新
    if (APP_STATE.currentBookId === bookId) return;

    APP_STATE.currentBookId = bookId;
    saveData('currentBookId', bookId);

    // 确保新词书数据已初始化
    getBookWords(bookId);

    // 刷新所有相关UI（只调用一次，避免重复渲染）
    renderBooksPage();
    renderHomePage();
    updateStatsSummary();

    // 更新首页词书名
    const book = BUILTIN_BOOKS[bookId];
    if (book) {
        document.getElementById('homeBookName').textContent = book.name;
    }

    console.log('📚 已切换到词书:', book ? book.name : bookId);
}

function renderCustomWords() {
    const words = getCurrentBookWords();
    const customWords = words.filter(w => w.isCustom);
    const container = document.getElementById('customWordList');

    if (customWords.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:var(--text-tertiary);padding:12px;">还没有自定义单词哦~ 🐱</p>';
        return;
    }

    container.innerHTML = customWords.map(w => `
        <div class="custom-word-item">
            <div class="cw-text">
                <div class="cw-english">${escapeHtml(w.english)}</div>
                <div class="cw-chinese">${escapeHtml(w.meanings.join('，'))}</div>
            </div>
            <div class="cw-actions">
                <button class="btn-icon" onclick="editCustomWord('${w.id}')" title="编辑">✏️</button>
                <button class="btn-icon" onclick="deleteCustomWord('${w.id}')" title="删除">🗑️</button>
            </div>
        </div>
    `).join('');
}

// 添加自定义单词表单
function showAddWordForm(wordId) {
    const overlay = document.getElementById('wordFormOverlay');
    const form = document.getElementById('wordForm');

    form.reset();
    document.getElementById('wfId').value = '';

    if (wordId) {
        // 编辑模式
        document.getElementById('wordFormTitle').textContent = '✏️ 编辑自定义单词';
        const words = getCurrentBookWords();
        const word = words.find(w => w.id === wordId);
        if (word) {
            document.getElementById('wfId').value = word.id;
            document.getElementById('wfEnglish').value = word.english;
            document.getElementById('wfPhoneticUK').value = word.phoneticUK;
            document.getElementById('wfPhoneticUS').value = word.phoneticUS;
            document.getElementById('wfMeanings').value = word.meanings.join(', ');
            document.getElementById('wfEtymology').value = word.etymology;
            document.getElementById('wfSentences').value = word.sentences.join(' | ');
        }
    } else {
        document.getElementById('wordFormTitle').textContent = '✏️ 添加自定义单词';
    }

    overlay.classList.add('show');
}

function closeWordForm() {
    document.getElementById('wordFormOverlay').classList.remove('show');
}

function saveCustomWord(event) {
    event.preventDefault();

    const id = document.getElementById('wfId').value;
    const english = document.getElementById('wfEnglish').value.trim();
    const phoneticUK = document.getElementById('wfPhoneticUK').value.trim();
    const phoneticUS = document.getElementById('wfPhoneticUS').value.trim();
    const meaningsStr = document.getElementById('wfMeanings').value.trim();
    const etymology = document.getElementById('wfEtymology').value.trim();
    const sentencesStr = document.getElementById('wfSentences').value.trim();

    if (!english || !meaningsStr) {
        alert('请至少填写英文单词和中文释义~ 🐱');
        return;
    }

    const meanings = meaningsStr.split(/[,，]/).map(s => s.trim()).filter(Boolean);
    const sentences = sentencesStr.split('|').map(s => s.trim()).filter(Boolean);

    const words = getCurrentBookWords();

    if (id) {
        // 编辑模式
        const idx = words.findIndex(w => w.id === id);
        if (idx >= 0 && words[idx].isCustom) {
            words[idx].english = english;
            words[idx].phoneticUK = phoneticUK;
            words[idx].phoneticUS = phoneticUS;
            words[idx].meanings = meanings;
            words[idx].etymology = etymology;
            words[idx].sentences = sentences;
        }
    } else {
        // 新增
        const newWord = {
            id: APP_STATE.currentBookId + '_custom_' + Date.now(),
            english: english,
            phoneticUK: phoneticUK || '/—/',
            phoneticUS: phoneticUS || '/—/',
            meanings: meanings,
            etymology: etymology || '自定义单词',
            sentences: sentences.length > 0 ? sentences : ['自定义单词，暂无例句。'],
            status: 'new',
            reviewCount: 0,
            nextReviewDate: null,
            lastReviewDate: null,
            reviewInterval: 0,
            isCustom: true,
        };
        words.push(newWord);
    }

    saveBookWords(APP_STATE.currentBookId, words);
    closeWordForm();
    renderBooksPage();
    renderHomePage();
}

function editCustomWord(wordId) {
    showAddWordForm(wordId);
}

function deleteCustomWord(wordId) {
    if (!confirm('确定要删除这个单词吗？🐱')) return;
    const words = getCurrentBookWords();
    const filtered = words.filter(w => w.id !== wordId);
    saveBookWords(APP_STATE.currentBookId, filtered);
    renderBooksPage();
}

// ==================== 自测系统 ====================
let selectedTestMode = 'en2cn';

function selectTestMode(mode, btn) {
    selectedTestMode = mode;
    document.querySelectorAll('.btn-mode').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function startTest() {
    const words = getCurrentBookWords();
    const count = parseInt(document.getElementById('testCountRange').value);

    if (words.length < 4) {
        alert('当前词书单词太少，至少需要4个单词才能测试~ 📚');
        return;
    }

    // 随机抽取单词
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(count, shuffled.length));

    if (selected.length < 4) {
        alert('词书单词不足，请添加更多单词~ 📚');
        return;
    }

    // 生成题目
    APP_STATE.testQuestions = selected.map((word, idx) => {
        // 随机选3个干扰项 + 1个正确答案
        const others = words.filter(w => w.id !== word.id);
        const distractors = others.sort(() => Math.random() - 0.5).slice(0, 3);

        let question, correctAnswer, allOptions;

        if (selectedTestMode === 'en2cn') {
            // 英译中：看到英文，选中文释义
            question = word.english;
            correctAnswer = word.meanings[0];
            const wrongAnswers = distractors.map(w => w.meanings[0]);
            allOptions = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
        } else {
            // 中译英：看到中文，选英文
            question = word.meanings[0];
            correctAnswer = word.english;
            const wrongAnswers = distractors.map(w => w.english);
            allOptions = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
        }

        return {
            word: word,
            question: question,
            correctAnswer: correctAnswer,
            options: allOptions,
        };
    });

    APP_STATE.testIndex = 0;
    APP_STATE.testCorrect = 0;
    APP_STATE.testWrong = [];

    // 显示答题界面
    document.getElementById('testSetup').style.display = 'none';
    document.getElementById('testQuiz').style.display = '';
    document.getElementById('testReport').style.display = 'none';
    document.getElementById('mistakeBook').style.display = 'none';

    showTestQuestion(0);
}

function showTestQuestion(index) {
    if (index >= APP_STATE.testQuestions.length) {
        finishTest();
        return;
    }

    APP_STATE.testIndex = index;
    const q = APP_STATE.testQuestions[index];

    document.getElementById('quizCounter').textContent =
        '第 ' + (index + 1) + '/' + APP_STATE.testQuestions.length + ' 题';
    document.getElementById('quizQuestion').textContent = q.question;

    const optionsHtml = q.options.map((opt, i) => `
        <button class="quiz-option" onclick="answerQuestion(${i}, this)" data-answer="${escapeHtml(opt)}">
            ${String.fromCharCode(65 + i)}. ${escapeHtml(opt)}
        </button>
    `).join('');
    document.getElementById('quizOptions').innerHTML = optionsHtml;
}

function answerQuestion(optionIndex, btnElement) {
    const q = APP_STATE.testQuestions[APP_STATE.testIndex];
    const selectedAnswer = btnElement.dataset.answer;
    const isCorrect = selectedAnswer === q.correctAnswer;

    // 高亮所有选项
    const allOptions = document.querySelectorAll('.quiz-option');
    allOptions.forEach(opt => {
        opt.disabled = true;
        if (opt.dataset.answer === q.correctAnswer) {
            opt.classList.add('correct');
        }
    });

    if (isCorrect) {
        APP_STATE.testCorrect++;
        btnElement.classList.add('correct');
    } else {
        btnElement.classList.add('wrong');
        APP_STATE.testWrong.push(q.word);
        // 保存到错题本
        const mistakes = getMistakes(APP_STATE.currentBookId);
        if (!mistakes.find(m => m.id === q.word.id)) {
            mistakes.push(q.word);
            saveMistakes(APP_STATE.currentBookId, mistakes);
        }
    }

    // 延迟后下一题
    setTimeout(() => {
        showTestQuestion(APP_STATE.testIndex + 1);
    }, 800);
}

function finishTest() {
    const total = APP_STATE.testQuestions.length;
    const correct = APP_STATE.testCorrect;
    const wrong = APP_STATE.testWrong.length;
    const rate = total > 0 ? Math.round((correct / total) * 100) : 0;

    document.getElementById('testQuiz').style.display = 'none';
    document.getElementById('testReport').style.display = '';

    document.getElementById('reportTotal').textContent = total;
    document.getElementById('reportCorrect').textContent = correct;
    document.getElementById('reportWrong').textContent = wrong;
    document.getElementById('reportRate').textContent = rate + '%';

    // 震动反馈
    if (navigator.vibrate) {
        navigator.vibrate([30, 50, 30, 50, 30]);
    }

    // 更新统计
    const stats = getStats();
    stats.totalLearned = (stats.totalLearned || 0) + total;
    saveStats(stats);
}

function endTest() {
    if (confirm('确定要结束当前测试吗？已完成题目将计入统计~ 🐱')) {
        finishTest();
    }
}

function resetTest() {
    document.getElementById('testReport').style.display = 'none';
    document.getElementById('testSetup').style.display = '';
    APP_STATE.testQuestions = [];
    APP_STATE.testIndex = 0;
    APP_STATE.testCorrect = 0;
    APP_STATE.testWrong = [];
}

function reviewMistakes() {
    const mistakes = getMistakes(APP_STATE.currentBookId);
    const container = document.getElementById('mistakeBook');
    container.style.display = '';

    if (mistakes.length === 0) {
        document.getElementById('mistakeList').innerHTML =
            '<p style="text-align:center;color:var(--text-secondary);padding:12px;">🎉 没有错题，太棒了！</p>';
        return;
    }

    document.getElementById('mistakeList').innerHTML = mistakes.map(m => `
        <div class="mistake-item">
            <span><b>${escapeHtml(m.english)}</b> — ${escapeHtml(m.meanings[0])}</span>
        </div>
    `).join('');
}

function clearMistakes() {
    if (confirm('确定要清空错题本吗？🐱')) {
        saveMistakes(APP_STATE.currentBookId, []);
        reviewMistakes();
    }
}

// ==================== 统计页面 ====================
function renderStatsPage() {
    updateStatsSummary();
    renderCalendarStrip();
    setTimeout(renderWeeklyChart, 400);
}

function updateStatsSummary() {
    const words = getCurrentBookWords();
    const stats = getStats();

    document.getElementById('statTotalLearned').textContent = stats.totalLearned || 0;
    document.getElementById('statMastered').textContent = words.filter(w => w.status === 'mastered').length;
    document.getElementById('statFuzzy').textContent = words.filter(w => w.status === 'fuzzy').length;
    document.getElementById('statForgotten').textContent = words.filter(w => w.status === 'forgotten').length;
    document.getElementById('homeStreak').textContent = calculateStreak();
}

// 周进度图表
let weeklyChartInstance = null;

function renderWeeklyChart() {
    const canvas = document.getElementById('weeklyChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const stats = getStats();
    const weekDays = getWeekDays();
    const labels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    const newData = weekDays.map(d => stats.weeklyNew[d] || 0);
    const reviewData = weekDays.map(d => stats.weeklyReview[d] || 0);

    if (weeklyChartInstance) {
        weeklyChartInstance.destroy();
    }

    const isDark = APP_STATE.theme === 'dark';
    const textColor = isDark ? '#B0B0BA' : '#8E8E93';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

    weeklyChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '🆕 新学单词',
                    data: newData,
                    backgroundColor: isDark ? 'rgba(212,137,154,0.7)' : 'rgba(255,181,194,0.7)',
                    borderColor: isDark ? '#D4899A' : '#FFB5C2',
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false,
                },
                {
                    label: '🔄 复习单词',
                    data: reviewData,
                    backgroundColor: isDark ? 'rgba(138,201,173,0.7)' : 'rgba(181,234,215,0.7)',
                    borderColor: isDark ? '#8AC9AD' : '#B5EAD7',
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textColor,
                        font: { family: 'var(--font)', size: 12 },
                        padding: 16,
                        usePointStyle: true,
                        pointStyleWidth: 10,
                    },
                },
            },
            scales: {
                x: {
                    grid: { color: gridColor },
                    ticks: { color: textColor, font: { size: 11 } },
                },
                y: {
                    beginAtZero: true,
                    grid: { color: gridColor },
                    ticks: {
                        color: textColor,
                        font: { size: 11 },
                        stepSize: 1,
                    },
                },
            },
        },
    });
}

// 获取本周一到周日的日期字符串
function getWeekDays() {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(now);
    monday.setDate(now.getDate() + mondayOffset);

    const days = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        days.push(formatDate(d));
    }
    return days;
}

function getTodayStr() {
    return formatDate(new Date());
}

function formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
}

// 打卡日历
function renderCalendarStrip() {
    const stats = getStats();
    const container = document.getElementById('calendarStrip');
    const today = new Date();
    const days = [];

    // 生成近30天
    for (let i = 29; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dateStr = formatDate(d);
        const isChecked = !!stats.checkins[dateStr];
        const isToday = dateStr === formatDate(today);
        days.push({ dateStr, isChecked, isToday, day: d.getDate() });
    }

    container.innerHTML = days.map(d => `
        <div class="calendar-day ${d.isChecked ? 'checked' : ''} ${d.isToday ? 'today' : ''}"
             title="${d.dateStr}">
            <span class="cal-date">${d.day}</span>
            <span class="cal-icon">${d.isChecked ? '✅' : '·'}</span>
        </div>
    `).join('');

    document.getElementById('calendarStreak').textContent = calculateStreak();
}

function calculateStreak() {
    const stats = getStats();
    const today = new Date();
    let streak = 0;

    for (let i = 0; i < 365; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dateStr = formatDate(d);
        if (stats.checkins[dateStr]) {
            streak++;
        } else if (i > 0) {
            break; // 从今天开始，今天没打卡不算断
        }
    }
    return streak;
}

function autoCheckinToday() {
    const today = getTodayStr();
    const stats = getStats();
    // 如果今天有学习记录但没有打卡标记，自动补打卡
    const hasActivity = (stats.weeklyNew[today] || 0) > 0 || (stats.weeklyReview[today] || 0) > 0;
    if (hasActivity && !stats.checkins[today]) {
        stats.checkins[today] = true;
        saveStats(stats);
    }
}

function clearWeeklyStats() {
    if (!confirm('确定要清空本周统计数据吗？（学习进度不受影响）🐱')) return;
    const stats = getStats();
    stats.weeklyNew = {};
    stats.weeklyReview = {};
    saveStats(stats);
    renderStatsPage();
    renderHomePage();
}

// ==================== 设置页面 ====================
function loadSettingsToUI() {
    const settings = getSettings();
    document.getElementById('dailyNewRange').value = settings.dailyNewWords;
    document.getElementById('dailyNewLabel').textContent = settings.dailyNewWords;
    document.getElementById('dailyReviewRange').value = settings.dailyReviewWords;
    document.getElementById('dailyReviewLabel').textContent = settings.dailyReviewWords;

    // 主题按钮
    document.querySelectorAll('.btn-theme').forEach(b => {
        b.classList.remove('active');
        if (b.dataset.theme === APP_STATE.theme) b.classList.add('active');
    });
}

function saveSettings() {
    const settings = {
        dailyNewWords: parseInt(document.getElementById('dailyNewRange').value),
        dailyReviewWords: parseInt(document.getElementById('dailyReviewRange').value),
    };
    saveSettingsData(settings);
    renderHomePage();
}

function resetCurrentBook() {
    if (!confirm('确定要重置【' + (BUILTIN_BOOKS[APP_STATE.currentBookId]?.name || '当前') + '】的全部学习进度吗？此操作不可恢复！🐱')) return;
    if (!confirm('再次确认：所有学习记录、打卡数据、错题本都将清空！')) return;

    // 重置词书单词状态
    const words = getCurrentBookWords();
    const resetWords = words.map(w => {
        if (w.isCustom) return w; // 保留自定义单词
        return { ...w, status: 'new', reviewCount: 0, nextReviewDate: null, lastReviewDate: null, reviewInterval: 0 };
    });
    saveBookWords(APP_STATE.currentBookId, resetWords);

    // 清空错题本
    saveMistakes(APP_STATE.currentBookId, []);

    // 清空统计
    saveStats({ weeklyNew: {}, weeklyReview: {}, checkins: {}, totalLearned: 0 });

    updateAllUI();
    alert('已重置当前词书的学习进度~ 📚');
}

function clearAllData() {
    if (!confirm('⚠️ 确定要清空所有本地数据吗？所有词书进度、设置、自定义单词都将被删除！此操作不可恢复！')) return;
    if (!confirm('⚠️ 最后一次确认：真的要全部清空吗？')) return;

    localStorage.clear();
    location.reload();
}

// ==================== PWA 安装 ====================
function setupPWAInstall() {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        APP_STATE.deferredPrompt = e;
    });

    // 检测是否已安装
    if (window.matchMedia('(display-mode: standalone)').matches) {
        // 已在PWA模式下运行
        document.body.classList.add('pwa-mode');
    }
}

function showInstallPrompt() {
    const overlay = document.getElementById('installOverlay');
    const stepsEl = document.getElementById('installSteps');
    const btnInstall = document.getElementById('btnInstall');

    // 检测平台
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isAndroid = /Android/.test(navigator.userAgent);
    const isChrome = /Chrome/.test(navigator.userAgent) && !/Edge/.test(navigator.userAgent);

    if (isIOS) {
        stepsEl.innerHTML = `
            <p>1️⃣ 点击底部 Safari 的 <b>分享按钮</b> 📤</p>
            <p>2️⃣ 滑动找到 <b>「添加到主屏幕」</b></p>
            <p>3️⃣ 点击右上角 <b>「添加」</b> 即可 ✨</p>
        `;
    } else if (isAndroid && isChrome) {
        stepsEl.innerHTML = `
            <p>1️⃣ 点击右上角菜单 <b>⋮</b></p>
            <p>2️⃣ 选择 <b>「添加到主屏幕」</b></p>
            <p>3️⃣ 确认安装即可 ✨</p>
        `;
    } else {
        stepsEl.innerHTML = `
            <p>1️⃣ 打开浏览器菜单</p>
            <p>2️⃣ 找到 <b>「添加到主屏幕」</b> 或 <b>「安装」</b></p>
            <p>3️⃣ 确认安装即可 ✨</p>
        `;
    }

    // 如果有原生安装提示
    if (APP_STATE.deferredPrompt && !isIOS) {
        btnInstall.style.display = '';
        btnInstall.onclick = async () => {
            try {
                await APP_STATE.deferredPrompt.prompt();
                const result = await APP_STATE.deferredPrompt.userChoice;
                console.log('PWA安装结果:', result.outcome);
                APP_STATE.deferredPrompt = null;
            } catch (e) {
                console.log('PWA安装失败:', e);
            }
            overlay.classList.remove('show');
        };
    } else {
        btnInstall.style.display = 'none';
    }

    overlay.classList.add('show');
}

document.getElementById('btnDismissInstall').addEventListener('click', () => {
    document.getElementById('installOverlay').classList.remove('show');
});

// 点击遮罩关闭
document.getElementById('installOverlay').addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('show');
});
document.getElementById('checkinOverlay').addEventListener('click', function(e) {
    if (e.target === this) closeCheckin();
});
document.getElementById('wordFormOverlay').addEventListener('click', function(e) {
    if (e.target === this) closeWordForm();
});

// ==================== 工具函数 ====================
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function updateAllUI() {
    renderHomePage();
    renderBooksPage();
    updateStatsSummary();
}

// Service Worker 注册状态监听
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(() => {
        console.log('📦 Service Worker 已就绪，支持离线使用');
    });
}

// ==================== 启动应用 ====================
document.addEventListener('DOMContentLoaded', initApp);

// 监听页面可见性变化，恢复时刷新数据
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        updateAllUI();
        autoCheckinToday();
    }
});

// 监听系统主题变化
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        // 仅当用户未手动设置主题时跟随系统
        const userSetTheme = loadData('theme', null);
        if (!userSetTheme) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

console.log('🌸 马卡龙英语单词打卡 PWA 应用已就绪！');
console.log('📚 内置词书：中考、高考、四级、六级、考研');
console.log('🐱 每天进步一点点~');
