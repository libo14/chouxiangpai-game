// 抽象派大冒险 - 故事内容
const storyData = {
    // ===== 序章 =====
    'start': {
        title: '2019年12月·百度贴吧',
        chapter: '序章',
        text: `夜深了，你盯着电脑屏幕，刷新着那个熟悉的页面。
百度贴吧——曾经热闹非凡的狗粉丝聚集地，如今却一片死寂。
"该贴吧已被封禁"几个大字刺痛了你的眼睛。
你握紧了鼠标，回忆起那些欢乐的日子。抽象文化、表情包大战、各种整活...
一切都结束了吗？
突然，QQ群里传来一条消息：「兄弟们，纯猫人带我们转移到Qunqun！」`,
        choices: [
            { text: '立刻点开链接查看', next: 'check_link', effects: { luck: 5 } },
            { text: '先观望一下形势', next: 'wait_and_see', effects: { luck: -5, fame: 5 } },
            { text: '叹口气，准备睡觉', next: 'sleep_first', effects: { wealth: 5 } }
        ]
    },

    'check_link': {
        title: '第一时间响应',
        chapter: '第一章：迁徙',
        text: `你毫不犹豫地点开了链接。
Qunqun，一个你从未听说过的平台。界面简陋，功能有限，但...这不重要。
重要的是，兄弟们都在这里！
纯猫人发来消息：「欢迎新人！我们要在这里重建抽象文化！」
群里已经有好几百人了，大家热情高涨地讨论着未来的计划。
你感到一股暖流涌上心头。`,
        effects: { fame: 10 },
        choices: [
            { text: '积极发言，展示存在感', next: 'active_speak', effects: { fame: 15, luck: 5 } },
            { text: '默默潜水，了解情况', next: 'lurk_around', effects: { luck: 10 } },
            { text: '立刻开始创作表情包', next: 'make_meme', effects: { fame: 10, wealth: -5 } }
        ]
    },

    'wait_and_see': {
        title: '谨慎的选择',
        chapter: '第一章：迁徙',
        text: `你决定先观望一下。
毕竟，网络上骗子那么多，万一是钓鱼链接呢？
几个小时过去了，群里的消息越来越多，似乎确实是真的。
但当你终于决定加入时，发现自己比别人晚了一大步。
纯猫人注意到你：「这位兄弟来得有点晚啊，不过没关系，我们不抛弃任何一个人！」`,
        choices: [
            { text: '诚恳道歉，表示以后会积极', next: 'apologize', effects: { fame: 5 } },
            { text: '用自嘲化解尴尬', next: 'self_mock', effects: { luck: 10, fame: 10 } },
            { text: '假装什么都没发生', next: 'ignore_it', effects: { luck: -10 } }
        ]
    },

    'sleep_first': {
        title: '休息一下',
        chapter: '第一章：迁徙',
        text: `你决定先睡一觉，明天再说。
一觉醒来，发现群里已经炸开了锅。
Qunqun上已经建立起了新的根据地，各种活动正在如火如荼地进行。
你有些后悔昨晚没有第一时间跟上，但也庆幸自己精神饱满。
现在，是时候加入这场大冒险了！`,
        choices: [
            { text: '精神抖擞地加入讨论', next: 'join_fresh', effects: { luck: 15, fame: 5 } },
            { text: '先花时间研究Qunqun怎么用', next: 'study_platform', effects: { wealth: 10, luck: 5 } }
        ]
    },

    // ===== 第一章分支 =====
    'active_speak': {
        title: '崭露头角',
        chapter: '第一章：迁徙',
        text: `你开始积极发言，很快就引起了大家的注意。
「这哥们挺能说的啊！」
「有点东西，关注了！」
纯猫人也注意到了你：「新来的这位不错，有当管理的潜质。」
你感到前所未有的成就感，这可能是你在抽象圈大展身手的开始！`,
        effects: { fame: 20, flags: { noticed_by_leader: true } },
        choices: [
            { text: '继续努力，争取更大影响力', next: 'chase_fame', effects: { fame: 10 } },
            { text: '保持低调，稳扎稳打', next: 'stay_humble', effects: { luck: 15 } }
        ]
    },

    'lurk_around': {
        title: '暗中观察',
        chapter: '第一章：迁徙',
        text: `你选择默默潜水，观察着群里的一切。
渐渐地，你开始理解这个圈子的规则和文化。
谁是活跃分子，谁是老油条，谁可以信任，谁需要提防...
这些信息可能在未来派上用场。
与此同时，你也收集了不少有趣的表情包和梗图。`,
        effects: { luck: 10, flags: { observer: true } },
        choices: [
            { text: '时机成熟，开始活跃', next: 'start_active', effects: { fame: 15 } },
            { text: '继续当个神秘人', next: 'stay_mysterious', effects: { luck: 10, fame: 5 } }
        ]
    },

    'make_meme': {
        title: '创作者之路',
        chapter: '第一章：迁徙',
        text: `你决定用实际行动证明自己——创作表情包！
熬了一个通宵，你的第一批作品终于完成了。
发到群里后，反响出乎意料的好！
「卧槽，这个绝了！」
「转发了转发了！」
「作者是谁？必须关注！」
你的名气开始在圈内传开。`,
        effects: { fame: 20, wealth: -10, flags: { meme_creator: true } },
        choices: [
            { text: '继续创作，打造个人品牌', next: 'build_brand', effects: { fame: 20, wealth: -5 } },
            { text: '接一些约稿赚点钱', next: 'take_orders', effects: { wealth: 20, fame: 5 } }
        ]
    },

    // ===== 更多分支节点 =====
    'apologize': {
        title: '真诚道歉',
        chapter: '第一章：迁徙',
        text: `「抱歉兄弟们，我来晚了！以后一定积极参与！」
你的真诚打动了大家。
纯猫人拍了拍你的肩膀（虚拟的）：「没事，能来就好，我们需要每一个兄弟！」
群里的气氛更加融洽了，你感到被接纳的温暖。`,
        effects: { fame: 10, luck: 5 },
        choices: [
            { text: '说到做到，开始积极参与', next: 'active_participate' },
            { text: '感谢大家的包容', next: 'express_thanks' }
        ]
    },

    'self_mock': {
        title: '自嘲达人',
        chapter: '第一章：迁徙',
        text: `「哈哈，我这人就是慢半拍，上次股票也是这样，买在最高点！」
群里一阵哄笑。
「这个逼有点意思啊！」
「难得一见的清醒人！」
你用幽默化解了尴尬，还赢得了不少好感。`,
        effects: { fame: 15, luck: 10 },
        choices: [
            { text: '继续发挥幽默天赋', next: 'be_funny', effects: { fame: 10 } },
            { text: '趁热打铁分享一些段子', next: 'share_jokes', effects: { fame: 15, luck: 5 } }
        ]
    },

    // ===== 第二章开始 =====
    'chase_fame': {
        title: '追逐名望',
        chapter: '第二章：崛起',
        text: `在接下来的日子里，你不断努力，逐渐成为了圈内的知名人物。
发帖、互动、创作，你几乎把所有业余时间都投入其中。
你的粉丝数量节节攀升，影响力也越来越大。
但与此同时，你也感到前所未有的疲惫...
纯猫人私信你：「兄弟，要不要来当个管理？」`,
        effects: { fame: 25 },
        choices: [
            { text: '欣然接受，这是我的目标！', next: 'become_admin', effects: { fame: 20, luck: -5 } },
            { text: '婉拒，我只想当个普通成员', next: 'stay_member', effects: { luck: 15 } },
            { text: '先考虑一下再说', next: 'think_about_it', effects: { luck: 5 } }
        ]
    },

    'stay_humble': {
        title: '韬光养晦',
        chapter: '第二章：崛起',
        text: `你选择保持低调，稳扎稳打。
虽然没有成为最耀眼的明星，但你赢得了真正的尊重。
大家都知道你是个靠谱的人，有事都愿意找你帮忙。
这种信任，比虚名更加珍贵。`,
        effects: { luck: 20, fame: 10 },
        choices: [
            { text: '继续做好自己', next: 'be_yourself' },
            { text: '用实力说话', next: 'show_strength', effects: { fame: 15 } }
        ]
    },

    'become_admin': {
        title: '管理之路',
        chapter: '第二章：崛起',
        text: `你成为了管理员！
权力带来责任，也带来麻烦。
每天要处理各种纠纷、删违规帖子、平衡各方利益...
但看着社区蒸蒸日上，一切都是值得的。`,
        effects: { fame: 30, luck: -10, flags: { is_admin: true } },
        choices: [
            { text: '认真履行职责', next: 'do_duty', effects: { fame: 10 } },
            { text: '尝试进行改革', next: 'try_reform', effects: { fame: 20, luck: -15 } }
        ]
    },

    // ===== 结局分支 =====
    'good_ending': {
        title: '【结局】抽象的胜利',
        chapter: '终章',
        text: `时光飞逝，转眼间已是2020年。
在你和众多兄弟的努力下，抽象文化在Qunqun上蓬勃发展。
那些曾经的欢乐没有消失，而是在新的土地上生根发芽。
纯猫人发来消息：「兄弟，感谢你一直以来的支持。我们做到了！」
你微笑着敲下回复：「不客气，这是我们共同的家。」

🎊 恭喜你达成【好结局】：抽象的胜利
幸运值: {luck} | 财富值: {wealth} | 名望值: {fame}`,
        choices: [
            { text: '🔄 重新开始新的冒险', next: 'start' }
        ]
    },

    'bad_ending': {
        title: '【结局】遗憾离场',
        chapter: '终章',
        text: `事情并没有按预期发展...
由于种种原因，你最终离开了这个圈子。
那些曾经并肩作战的日子，成为了回忆。
但人生就是这样，有聚有散。
也许某一天，你会在另一个地方，遇见另一群有趣的人。

😔 你达成了【坏结局】：遗憾离场
幸运值: {luck} | 财富值: {wealth} | 名望值: {fame}`,
        choices: [
            { text: '🔄 重来一次？', next: 'start' }
        ]
    },

    'neutral_ending': {
        title: '【结局】平凡之路',
        chapter: '终章',
        text: `日子一天天过去，平淡而真实。
你没有成为什么大人物，也没有经历太多波折。
就这样，你在Qunqun上度过了一段还算愉快的时光。
这段经历成为你人生中一个特别的注脚。

😊 你达成了【普通结局】：平凡之路
幸运值: {luck} | 财富值: {wealth} | 名望值: {fame}`,
        choices: [
            { text: '🔄 换条路试试？', next: 'start' }
        ]
    },

    // ===== 占位节点 =====
    'active_participate': {
        title: '积极参与',
        chapter: '第一章：迁徙',
        text: `你开始积极参与各种活动。发帖、回帖、分享表情包...
渐渐地，大家都认识了你。
「每天都能看到这哥们，真的是劳模！」
你的努力没有白费，开始在圈内崭露头角。`,
        effects: { fame: 15, luck: 5 },
        choices: [
            { text: '继续努力', next: 'chase_fame' },
            { text: '适当休息', next: 'stay_humble' }
        ]
    },

    'express_thanks': {
        title: '表达感谢',
        chapter: '第一章：迁徙',
        text: `「谢谢大家的理解！」
这份善意让你更加珍惜这个群体。
你暗下决心，一定要为这个圈子做出贡献。`,
        effects: { luck: 10 },
        choices: [
            { text: '开始行动吧！', next: 'active_participate' }
        ]
    },

    'start_active': {
        title: '出山时刻',
        chapter: '第一章：迁徙',
        text: `潜水多日后，你决定浮出水面。带着之前观察到的信息，你的每次发言都恰到好处。
「这人虽然不常说话，但一开口就是干货！」
你的神秘感反而成了加分项。`,
        effects: { fame: 20, luck: 10 },
        choices: [
            { text: '继续保持这个风格', next: 'chase_fame' }
        ]
    },

    'stay_mysterious': {
        title: '神秘人设',
        chapter: '第一章：迁徙',
        text: `你继续保持神秘，偶尔出现，惜字如金。这反而让人更加好奇。
「这人到底什么来头？」
有时候，少即是多。`,
        effects: { luck: 15, fame: 10 },
        choices: [
            { text: '继续神秘下去', next: 'stay_humble' },
            { text: '偶尔展示实力', next: 'chase_fame' }
        ]
    },

    'build_brand': {
        title: '个人品牌',
        chapter: '第二章：崛起',
        text: `你开始系统地打造个人品牌。统一的风格、固定的更新频率、与粉丝的互动...
渐渐地，你成了圈内知名的创作者。
但随之而来的是更大的压力和期望。`,
        effects: { fame: 30, wealth: -10 },
        choices: [
            { text: '坚持下去', next: 'good_ending', condition: { fame: 70 } },
            { text: '感觉有点累了', next: 'neutral_ending' }
        ]
    },

    'take_orders': {
        title: '约稿赚钱',
        chapter: '第二章：崛起',
        text: `开始接约稿后，你的经济状况好了不少。既能做喜欢的事，又能赚钱，简直完美！
但慢慢地，你发现自己越来越像在"上班"...
创作的乐趣似乎在减少。`,
        effects: { wealth: 30, fame: 10, luck: -5 },
        choices: [
            { text: '平衡一下', next: 'neutral_ending' },
            { text: '继续赚钱要紧', next: 'bad_ending', condition: { luck: -30 } }
        ]
    },

    'join_fresh': {
        title: '精力充沛',
        chapter: '第一章：迁徙',
        text: `休息好了就是不一样！你精神抖擞地加入讨论。
清晰的思路和充沛的精力让你很快融入了群体。
「这哥们看起来很精神啊！」`,
        effects: { luck: 10, fame: 10 },
        choices: [
            { text: '继续保持良好状态', next: 'stay_humble' },
            { text: '趁状态好多表现', next: 'chase_fame' }
        ]
    },

    'study_platform': {
        title: '研究平台',
        chapter: '第一章：迁徙',
        text: `你花时间研究了Qunqun的各种功能。
虽然它有些简陋，但也有独特的优势。
了解平台后，你更有信心在这里立足了。`,
        effects: { luck: 10, wealth: 5 },
        choices: [
            { text: '开始行动', next: 'active_participate' }
        ]
    },

    'ignore_it': {
        title: '假装无事',
        chapter: '第一章：迁徙',
        text: `你选择假装什么都没发生，直接开始发言。但气氛有点尴尬...
还好大家都是自己人，很快就翻篇了。
不过这种处理方式可能给别人留下了不太好的印象。`,
        effects: { luck: -15, fame: -5 },
        choices: [
            { text: '以后注意吧', next: 'active_participate' }
        ]
    },

    'be_funny': {
        title: '群宠诞生',
        chapter: '第一章：迁徙',
        text: `你的幽默感让你成了群里的开心果。每次你发言，大家都期待着笑料。
「等等，让我先准备好纸巾擦眼泪！」
被人喜欢的感觉真好。`,
        effects: { fame: 15, luck: 10 },
        choices: [
            { text: '享受这种感觉', next: 'stay_humble' }
        ]
    },

    'share_jokes': {
        title: '段子手',
        chapter: '第一章：迁徙',
        text: `你开始分享各种段子和趣事。原创的、收集的，都深受欢迎。
渐渐地，大家习惯了有你的日子。
「要是这哥们今天不发段子，我都不习惯！」`,
        effects: { fame: 20, luck: 10 },
        choices: [
            { text: '继续快乐', next: 'good_ending', condition: { fame: 60, luck: 60 } },
            { text: '继续努力', next: 'chase_fame' }
        ]
    },

    'be_yourself': {
        title: '做自己',
        chapter: '第二章：崛起',
        text: `你坚持做自己，不随波逐流。这种态度赢得了真正朋友的尊重。
也许你不是最出名的，但你活得最真实。`,
        effects: { luck: 20 },
        choices: [
            { text: '继续这样的生活', next: 'good_ending', condition: { luck: 70 } },
            { text: '偶尔也想出风头', next: 'chase_fame' }
        ]
    },

    'show_strength': {
        title: '实力说话',
        chapter: '第二章：崛起',
        text: `你决定用实力证明自己。不靠刷存在感，而是靠真本事。
慢慢地，大家开始认可你的能力。
「这人是真有水平！」`,
        effects: { fame: 20, luck: 10 },
        choices: [
            { text: '继续沉淀', next: 'good_ending', condition: { fame: 60 } }
        ]
    },

    'stay_member': {
        title: '普通成员',
        chapter: '第二章：崛起',
        text: `你婉拒了管理职位，选择继续当普通成员。
「当管理太累了，我就想开心玩玩。」
纯猫人表示理解：「没问题，怎么舒服怎么来！」`,
        effects: { luck: 20 },
        choices: [
            { text: '享受简单的快乐', next: 'good_ending', condition: { luck: 65 } },
            { text: '保持现状', next: 'neutral_ending' }
        ]
    },

    'think_about_it': {
        title: '深思熟虑',
        chapter: '第二章：崛起',
        text: `你告诉纯猫人需要考虑一下。权力意味着责任，你需要想清楚。
几天后，你做出了决定...`,
        effects: { luck: 5 },
        choices: [
            { text: '我准备好了，接受！', next: 'become_admin' },
            { text: '还是算了吧', next: 'stay_member' }
        ]
    },

    'do_duty': {
        title: '尽职尽责',
        chapter: '第三章：担当',
        text: `你认真履行管理职责，公平公正地处理每一件事。虽然辛苦，但价值感满满。
在你的努力下，社区越来越和谐。`,
        effects: { fame: 20, luck: 10 },
        choices: [
            { text: '继续坚持', next: 'good_ending' }
        ]
    },

    'try_reform': {
        title: '改革者',
        chapter: '第三章：担当',
        text: `你尝试进行一些改革，希望让社区变得更好。
有人支持，有人反对，争议不小。
最终结果如何，取决于你的坚持和智慧。`,
        effects: { fame: 25, luck: -20 },
        choices: [
            { text: '坚持改革', next: 'good_ending', condition: { luck: 40, fame: 80 } },
            { text: '听取意见调整', next: 'neutral_ending' },
            { text: '放弃算了', next: 'bad_ending' }
        ]
    }
};
