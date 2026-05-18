// 模拟数据 — 后续替换为 API 调用
const api = {
  // 陪玩主播列表
  getGameStreamers() {
    return [
      {
        id: 's001', name: '星辰·阿杰', avatar: '', tag: '王者陪 T0',
        games: ['王者荣耀', '英雄联盟'], rank: '王者100星',
        price: 80, unit: '/局', rating: 4.9, orders: 2316,
        badge: '王者陪', badgeColor: '#F5C542', online: true,
        desc: '前职业青训选手，Carry全场不带飞不收费',
        voice: '温柔低音炮',
        services: [
          { name: '王者荣耀排位', price: 80, unit: '/局' },
          { name: '英雄联盟排位', price: 70, unit: '/局' },
          { name: '游戏指导教学', price: 150, unit: '/小时' }
        ]
      },
      {
        id: 's002', name: '声优·小雨', avatar: '', tag: '声优陪 T1',
        games: ['永劫无间', '和平精英'], rank: '无双修罗',
        price: 50, unit: '/局', rating: 4.8, orders: 1892,
        badge: '声优陪', badgeColor: '#BB86FC', online: true,
        desc: '普通话一乙，ASMR专业户，声线可甜可御',
        voice: '多声线切换',
        services: [
          { name: '永劫无间陪玩', price: 50, unit: '/局' },
          { name: '和平精英陪玩', price: 40, unit: '/局' },
          { name: 'ASMR哄睡', price: 88, unit: '/30分钟' }
        ]
      },
      {
        id: 's003', name: '树洞·小北', avatar: '', tag: '树洞陪 T1',
        games: ['原神', '星穹铁道'], rank: '资深玩家',
        price: 40, unit: '/局', rating: 4.9, orders: 1567,
        badge: '树洞陪', badgeColor: '#FC86BE', online: false,
        desc: '心理学背景，不只陪你打游戏，更懂你的情绪',
        voice: '温暖治愈系',
        services: [
          { name: '原神陪玩', price: 40, unit: '/局' },
          { name: '树洞深度聊', price: 150, unit: '/30分钟' },
          { name: '情感陪伴', price: 120, unit: '/30分钟' }
        ]
      },
      {
        id: 's004', name: '实习·柚子', avatar: '', tag: '实习陪',
        games: ['王者荣耀', '蛋仔派对'], rank: '王者50星',
        price: 9.9, unit: '/局', rating: 4.7, orders: 628,
        badge: '新人', badgeColor: '#45E2E2', online: true,
        desc: '新人主播，价格亲民，陪你开心打游戏',
        voice: '元气少女音',
        services: [
          { name: '王者荣耀陪玩', price: 9.9, unit: '/局' },
          { name: '蛋仔派对陪玩', price: 9.9, unit: '/局' }
        ]
      },
      {
        id: 's005', name: '王者·K神', avatar: '', tag: '王者陪 T0',
        games: ['英雄联盟', '无畏契约'], rank: '峡谷之巅王者',
        price: 100, unit: '/局', rating: 5.0, orders: 3201,
        badge: '王者陪', badgeColor: '#F5C542', online: true,
        desc: '前LDL职业选手，退役后专注陪玩，全网好评率第一',
        voice: '沉稳大叔音',
        services: [
          { name: '英雄联盟排位', price: 100, unit: '/局' },
          { name: '无畏契约排位', price: 90, unit: '/局' },
          { name: '职业级教学', price: 300, unit: '/小时' }
        ]
      }
    ];
  },

  // 陪伴服务列表
  getCompanionServices() {
    return [
      { id: 'c001', name: '基础陪聊', icon: '💬', price: 10, unit: '/15分钟', 
        desc: '日常闲聊、解压吐槽、睡前陪伴', badge: '热门', category: '聊' },
      { id: 'c002', name: '角色扮演聊', icon: '🎭', price: 30, unit: '/15分钟',
        desc: '声线切换、情景演绎、定制剧情', badge: '特色', category: '聊' },
      { id: 'c003', name: '树洞深度聊', icon: '🌳', price: 80, unit: '/30分钟',
        desc: '深度共情倾听，非治疗导向的情绪梳理', badge: '精选', category: '聊' },
      { id: 'c004', name: '定制哄睡', icon: '🌙', price: 50, unit: '/30分钟',
        desc: '专业ASMR、定制故事、呼吸引导放松', badge: '深夜', category: '聊' },
      { id: 'c005', name: '陪诊陪护', icon: '🏥', price: 30, unit: '/次',
        desc: '全程语音陪伴挂号候诊取药，帮记医嘱', badge: '', category: '管家' },
      { id: 'c006', name: '搬家陪伴', icon: '📦', price: 50, unit: '/次',
        desc: '全程语音陪搬，帮做清单清点物品', badge: '', category: '管家' },
      { id: 'c007', name: '面试陪伴', icon: '💼', price: 30, unit: '/次',
        desc: '面试前模拟准备+加油打气+结果关心', badge: '', category: '管家' },
      { id: 'c008', name: '私人管家', icon: '👔', price: 100, unit: '/天',
        desc: '行程规划+情绪陪伴+生活琐事协调', badge: '高端', category: '管家' },
    ];
  },

  // 地陪服务列表
  getLocalServices() {
    return [
      { id: 'l001', name: '饭搭子', icon: '🍜', price: 150, unit: '/次',
        desc: '专属陪吃，聊天捧场，氛围拉满', badge: '热门', category: '社交' },
      { id: 'l002', name: '桌游搭子', icon: '🎲', price: 99, unit: '/次',
        desc: '剧本杀/狼人杀/麻将陪你玩', badge: '', category: '社交' },
      { id: 'l003', name: 'KTV陪唱', icon: '🎤', price: 150, unit: '/次',
        desc: '陪你唱、帮你捧场、带动气氛', badge: '', category: '社交' },
      { id: 'l004', name: '逛街搭子', icon: '🛍️', price: 200, unit: '/次',
        desc: '陪逛商场，帮挑衣服，做穿搭参考', badge: '', category: '生活' },
      { id: 'l005', name: '健身搭子', icon: '💪', price: 100, unit: '/次',
        desc: '陪跑步撸铁打球，陪坚持解闷打气', badge: '', category: '生活' },
      { id: 'l006', name: '生日陪过', icon: '🎂', price: 300, unit: '/次',
        desc: '帮订蛋糕布置惊喜拍照记录', badge: '精选', category: '节日' },
      { id: 'l007', name: '探店打卡', icon: '📸', price: 150, unit: '/次',
        desc: '陪网红店打卡、帮拍照修图', badge: '', category: '社交' },
      { id: 'l008', name: '商务随行', icon: '🤝', price: 800, unit: '/次',
        desc: '出差陪同，懂分寸会社交', badge: '高端', category: '高端' },
    ];
  },

  // 首页 Banner
  getBanners() {
    return [
      { id: 'b1', title: '新人专享', subtitle: '9.9元体验陪玩', color: '#45E2E2' },
      { id: 'b2', title: '深夜陪伴', subtitle: '专业哄睡·治愈独处', color: '#BB86FC' },
      { id: 'b3', title: '地陪上线', subtitle: '线下真实陪伴·全程监管', color: '#FC86BE' },
    ];
  }
};

module.exports = api;
