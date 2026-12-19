/* All experience text is adapted from the supplied December 2026 résumé. */
window.portfolioContent = {
  projects: [
    {
      date: '2026.03 — 2026.06', category: ['多智能体交互', 'Multi-agent interaction'],
      title: ['AI 应该在什么时候开口？', 'When should an AI speak?'],
      subtitle: ['基于开源多智能体环境的主动交互时机探索', 'Exploring proactive interaction in an open-source multi-agent environment'],
      description: ['模拟现实多人对话情境，探索AI助手的介入时机', 'Simulating real-world multi-person conversations to explore when an AI assistant should intervene.'],
      tags: [['人机交互', 'Human–computer interaction'], 'SocialMimic', ['发言意愿评分机制', 'Speaking-willingness scoring mechanism']],
      motif: 'agents',
      details: [
        ['我的工作', 'My contribution', '调研发言机制，将外向性、回应压力、目标需求、角色责任与收尾线索转化为 0–100 的发言意愿评分，用评分机制替代固定轮询发言，并设置低意愿阈值机制，让智能体在无需继续发言时停止参与，促进对话自然收尾。', 'Researched speaking mechanisms and designed a 0–100 willingness score using extraversion, response pressure, goal needs, role responsibility, and closing cues to replace fixed round-robin turns. Added a low-willingness threshold mechanism so agents could stop contributing when further speech was unnecessary, allowing conversations to end naturally.']
      ]
    },
    {
      date: '2024.09 — 2025.01', category: ['界面与交互实践', 'Interface & interaction'],
      title: ['心镜识情', 'Xin Jing Shi Qing'],
      subtitle: ['未来技术—百度大脑杯 · 三等奖', 'Future Technology–Baidu Brain Cup · Third prize'],
      description: ['从自学 Python GUI 开始，动手搭建项目交互界面的基础框架，并接入Huggingface上的视觉模型，实现调用摄像头识别人脸推断情绪并提出相应建议。一次把学习内容用于实际项目的尝试。', 'Started by teaching myself Python GUI development and building the project’s basic interactive interface framework, then integrated a vision model from Hugging Face to use the camera to detect faces, infer emotions, and offer corresponding suggestions. An opportunity to put learning into practice.'],
      tags: ['Python', 'GUI', 'OpenCV', ['自主学习', 'Self-directed learning']],
      motif: 'interface',
      details: [
        ['我的工作', 'My contribution', '自学 Python GUI，手搓项目交互界面的基础框架，将Huggingface开源人脸情绪识别模型接入项目，实现了一次从学习内容到实际项目尝试的闭环。', 'Taught myself Python GUI development, built the project’s interactive interface framework from scratch, and integrated an open-source facial emotion recognition model from Hugging Face, completing a cycle from learning to practical project development.'],
        ['项目结果', 'Project outcome', '项目获得未来技术—百度大脑杯三等奖。', 'The project received third prize in the Future Technology–Baidu Brain Cup.']
      ]
    }
  ],
  internship: [
    {
      category: ['生态合作与调研', 'Ecosystem collaboration'], title: ['小鹏 × 苹果生态合作', 'XPENG × Apple ecosystem collaboration'],
      description: ['收集使用案例，参与知识库接入调研。', 'Collected usage cases and researched knowledge-base integration.'],
      details: [['我的工作', 'My contribution', '收集、产出小鹏使用 MacBook 与 AI PC 的案例，用于官网宣传；调研推动苹果知识库接入小鹏内部智能体 Iron，围绕 IT 维修场景开展探索。', 'Collected and produced cases of MacBook and AI PC usage at XPENG for website communications. Researched and helped advance Apple knowledge-base integration into the internal agent Iron for IT support scenarios.']]
    },
    {
      category: ['工作流与智能体', 'Workflows & agents'], title: ['让 AI 要闻，自动抵达', 'Delivering AI news automatically'],
      description: ['使用 n8n 搭建每日要闻推送工作流。', 'Built a daily AI news delivery workflow with n8n.'],
      details: [['我的工作', 'My contribution', '用 n8n 搭建工作流与 Agent，每日自动向飞书群聊发送 AI 领域的要闻总结。', 'Built a workflow and agent in n8n to automatically send daily AI news summaries to a Feishu group chat.']]
    },
    {
      category: ['感知与分类', 'Sensing & classification'], title: ['用 Wi-Fi 感知空间', 'Sensing a room with Wi-Fi'],
      description: ['从 ESP32-S3 信号采集，到人员状态分类模型。', 'From ESP32-S3 signal collection to occupancy classification.'],
      details: [['我的工作', 'My contribution', '在房间内布置 6 个 ESP32-S3 芯片发射 Wi-Fi 信号，以电脑作为接收器，训练分类模型预测房间是否有人、人数及人员所处区域。', 'Placed six ESP32-S3 chips around a room as Wi-Fi transmitters and used a computer as the receiver. Trained classification models to predict occupancy, the number of people, and their areas within the room.']]
    }
  ],
  competitions: [
    {
      date: '2026.09', title: ['全国大学生数学建模竞赛', 'China Undergraduate Mathematical Contest in Modeling'], award: ['国家级二等奖', 'National second prize'],
      tags: [['极小极大优化', 'Minimax optimization'], ['路径规划', 'Route planning']],
      details: [
        ['选点建模', 'Location selection', '将示向误差转化为半平面交可行域，以接收半径下界刻画保证接收区域；以最坏定位直径为目标求解第二检测点，给出近优候选范围。', 'Converted bearing errors into feasible regions formed by intersecting half-planes. Characterized guaranteed reception with a lower bound on receiving radius and sought a second detection point by minimizing the worst-case localization diameter.'],
        ['覆盖与路径协同', 'Coverage & route coordination', '按频道构建联合覆盖，结合 R_min 覆盖判据、边界弧段连续覆盖判定、正负观测半平面约束及终端光学清除，使用删除—修复与 2-opt 协同规划任务和路径。', 'Built joint coverage by channel using an R_min criterion, continuous boundary-arc coverage checks, positive and negative observation constraints, and terminal optical clearance. Used delete–repair and 2-opt methods for coordinated task and route planning.']
      ]
    },
    {
      date: '2026.02', title: ['美国大学生数学建模竞赛', 'Mathematical Contest in Modeling'], award: ['H 奖 · Honorable Mention', 'Honorable Mention'],
      tags: [['敏感性分析', 'Sensitivity analysis'], ['蒙特卡洛模拟', 'Monte Carlo simulation']],
      details: [
        ['验证与敏感性分析', 'Validation & sensitivity analysis', '对照真实数据集验证模型结果；设计可控随机扰动实验，施加梯度乘法扰动，并使用蒙特卡洛模拟分析结果。', 'Validated model results against a real dataset. Designed controlled random-perturbation experiments using graded multiplicative disturbances and analyzed outcomes with Monte Carlo simulation.'],
        ['争议识别与规则比较', 'Disagreement & rule comparison', '建立赛事分歧量化体系与争议选手形式化识别模型，开展赛事轨迹可视化，并比较两种评选规则在不同不确定性下的表现。', 'Built a framework to quantify competition disagreement and formally identify disputed contestants. Visualized competition trajectories and compared two selection rules under different levels of uncertainty.']
      ]
    },
    {
      date: '2025.09', title: ['全国大学生数学建模竞赛', 'China Undergraduate Mathematical Contest in Modeling'], award: ['广东省一等奖', 'Guangdong provincial first prize'],
      tags: ['K-means', ['优化建模', 'Optimization']],
      details: [['分组与检测时点优化', 'Grouping & test timing', '使用 K-means 完成分组并验证模型稳健性。以时间成本与浓度损失的综合最小化为目标，定义分段损失函数，用移动中位数平滑浓度噪声，求解各组的最佳 NIPT 检测时点。', 'Used K-means for grouping and checked model robustness. Minimized a combined objective of time cost and concentration loss, defined a piecewise loss function, smoothed noise with a moving median, and derived NIPT testing times for each group.']]
    },
    {
      date: '2025.02', title: ['美国大学生数学建模竞赛', 'Mathematical Contest in Modeling'], award: ['S 奖 · Successful Participant', 'Successful Participant'],
      tags: [['数据处理', 'Data preparation'], ['论文写作', 'Paper writing']],
      details: [['我的工作', 'My contribution', '负责数据清洗与预处理、论文图表绘制、摘要撰写及排版。', 'Handled data cleaning and preprocessing, created figures, wrote the abstract, and typeset the paper.']]
    }
  ],
  campus: [
    {
      label: ['在球场上', 'ON THE PITCH'], title: ['和队友一起，踢好每一场。', 'Playing every match as a team.'],
      role: ['峻德书院足球队 · 队长', 'Junde College football team · Captain'],
      text: ['参与并组织球队备战，随队获得 2025 年华南理工大学“金阳光杯”足球院赛冠军，个人获得金靴奖。', 'Organized team preparations and played in the team that won SCUT’s 2025 Golden Sunshine Cup inter-college football championship. Received the Golden Boot award.'],
      tags: [['2025 院赛冠军', '2025 inter-college champions'], ['金靴奖', 'Golden Boot']],
      icon: 'football',
      photos: [
        { src: 'assets/previews/football.jpg', width: 720, height: 480,
          alt: ['足球场上与留学生球员同场比赛的瞬间', 'A moment on the pitch playing against an international student'],
          caption: ['球场上的比赛瞬间', 'A moment on the pitch'] }
      ]
    },
    {
      label: ['在镜头与文字之间', 'THROUGH WORDS & LENSES'], title: ['把城市的故事，带回校园。', 'Bringing city stories to campus.'],
      role: ['青年媒体中心 · 总负责人', 'Youth Media Center · Lead'],
      text: ['协调编辑、摄影与美编部门，策划“一日穿城”采风活动，在书院大厅推出“广州”主题展，并制作书院公众号推文。', 'Coordinated editorial, photography, and visual-design teams. Planned the “One Day Across the City” field activity, organized a Guangzhou-themed exhibition in the college hall, and produced articles for the college’s official WeChat account.'],
      tags: [['团队协作', 'Team coordination'], ['活动策划', 'Event planning']],
      icon: 'camera',
      photos: [
        { src: 'assets/previews/exhibition.jpg', width: 720, height: 521,
          alt: ['书院大厅中的广州主题展览全景', 'An overview of the Guangzhou-themed exhibition in the college hall'],
          caption: ['广州主题展 · 展览一角', 'Guangzhou exhibition · A glimpse of the exhibition'] },
        { src: 'assets/previews/planning.jpg', width: 720, height: 497,
          alt: ['广州主题展的策划现场照片', 'A photo from the Guangzhou exhibition planning'],
          caption: ['广州主题展 · 策划现场', 'Guangzhou exhibition · Behind the scenes'] }
      ]
    }
  ]
};
