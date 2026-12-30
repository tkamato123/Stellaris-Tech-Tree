window.ATLAS_DATA = {
 "version": "4.6.2",
 "nodes": [
  {
   "id": "tech_fission_power",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 0,
   "name": "裂变能源",
   "en": "Fission Power",
   "icon": "assets/wiki-icons/1cbdaae627db8024.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：裂变反应堆",
    "生物舰船部件：裂变代谢"
   ],
   "groups": []
  },
  {
   "id": "tech_fusion_power",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 1,
   "name": "聚变能源",
   "en": "Fusion Power",
   "icon": "assets/wiki-icons/00061dc97c4a0ef5.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁部件：聚变反应堆",
    "生物舰船部件：聚变代谢"
   ],
   "groups": [
    [
     "tech_fission_power"
    ]
   ]
  },
  {
   "id": "tech_cold_fusion_power",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "冷核聚变能源",
   "en": "Cold Fusion Power",
   "icon": "assets/wiki-icons/44a86a4edea44916.png",
   "cost": 2500,
   "weight": 75,
   "factor": 2,
   "desc": [
    "解锁部件：冷核聚变反应堆",
    "生物舰船部件：冷核聚变代谢"
   ],
   "groups": [
    [
     "tech_fusion_power"
    ]
   ]
  },
  {
   "id": "tech_antimatter_power",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "反物质能源",
   "en": "Antimatter Power",
   "icon": "assets/wiki-icons/c46042619264f05b.png",
   "cost": 5000,
   "weight": 60,
   "factor": 2,
   "desc": [
    "解锁部件：反物质反应堆",
    "生物舰船部件：反物质代谢"
   ],
   "groups": [
    [
     "tech_cold_fusion_power"
    ]
   ]
  },
  {
   "id": "tech_zero_point_power",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "零点能源",
   "en": "Zero Point Power",
   "icon": "assets/wiki-icons/e7e2c57a90f146e3.png",
   "cost": 10000,
   "weight": 40,
   "factor": 2,
   "desc": [
    "解锁部件：零点反应堆",
    "生物舰船部件：零点能代谢"
   ],
   "groups": [
    [
     "tech_antimatter_power"
    ]
   ]
  },
  {
   "id": "tech_jump_drive_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "跃迁引擎",
   "en": "Jump Drive",
   "icon": "assets/symbols/tech_jump_drive_1.svg",
   "cost": 16000,
   "weight": 30,
   "factor": 0.1,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁部件：跃迁引擎",
    "解锁特性：跃迁航行",
    "生物舰船部件：跃迁器官"
   ],
   "groups": [
    [
     "tech_zero_point_power"
    ]
   ]
  },
  {
   "id": "tech_arkship_exodus_jump",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "大迁徙跃迁协调仪",
   "en": "Exodus Jump Coordinator",
   "icon": "assets/symbols/tech_arkship_exodus_jump.svg",
   "cost": 10000,
   "weight": 40,
   "rare": true,
   "desc": [
    "解锁恒星基地模块：大迁徙跃迁协调仪"
   ],
   "groups": [
    [
     "tech_jump_drive_1"
    ],
    [
     "tech_arkship_tier_3"
    ]
   ]
  },
  {
   "id": "tech_dark_matter_power_core",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "暗物质能源",
   "en": "Dark Matter Power",
   "icon": "assets/symbols/tech_dark_matter_power_core.svg",
   "cost": 70000,
   "weight": 1,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁部件：暗物质反应堆",
    "生物舰船部件：暗物质代谢"
   ],
   "groups": [
    [
     "tech_zero_point_power"
    ]
   ]
  },
  {
   "id": "tech_reactor_boosters_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 0,
   "name": "反应堆增压器",
   "en": "Reactor Boosters",
   "icon": "assets/wiki-icons/5b9fb20b17edc25b.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：反应堆增压器"
   ],
   "groups": [
    [
     "tech_fission_power"
    ]
   ]
  },
  {
   "id": "tech_reactor_boosters_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 1,
   "name": "改良反应堆增压器",
   "en": "Improved Reactor Boosters",
   "icon": "assets/wiki-icons/0eb4c837b689a01e.png",
   "cost": 1500,
   "weight": 90,
   "factor": 1.5,
   "desc": [
    "解锁部件：改良反应堆增压器"
   ],
   "groups": [
    [
     "tech_reactor_boosters_1"
    ],
    [
     "tech_fusion_power"
    ]
   ]
  },
  {
   "id": "tech_reactor_boosters_3",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 1,
   "name": "先进反应堆增压器",
   "en": "Advanced Reactor Boosters",
   "icon": "assets/wiki-icons/bcd58b69694219a2.png",
   "cost": 6000,
   "weight": 50,
   "factor": 1.5,
   "desc": [
    "解锁部件：先进反应堆增压器"
   ],
   "groups": [
    [
     "tech_reactor_boosters_2"
    ],
    [
     "tech_antimatter_power"
    ]
   ]
  },
  {
   "id": "tech_lasers_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 0,
   "name": "红激光发射器",
   "en": "Red Lasers",
   "icon": "assets/wiki-icons/0759980de689e344.png",
   "cost": 500,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：红激光、红光投射器、红眼光线",
    "解锁恒星基地模块：激光炮阵"
   ],
   "groups": []
  },
  {
   "id": "tech_lasers_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 1,
   "name": "蓝激光发射器",
   "en": "Blue Lasers",
   "icon": "assets/wiki-icons/8352daea2a6c3095.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：蓝激光、蓝光投射器、蓝眼光线",
    "解锁特化：激光电容"
   ],
   "groups": [
    [
     "tech_lasers_1"
    ]
   ]
  },
  {
   "id": "tech_lasers_3",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "紫外激光发射器",
   "en": "UV Lasers",
   "icon": "assets/wiki-icons/4393b9ce5b58a137.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：紫外激光、紫外光投射器、紫外眼光线"
   ],
   "groups": [
    [
     "tech_lasers_2"
    ]
   ]
  },
  {
   "id": "tech_lasers_4",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "X射线发射器",
   "en": "X-Ray Lasers",
   "icon": "assets/wiki-icons/9a01b2b491a8f52c.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：X射线激光、X光投射器、X射线眼光线"
   ],
   "groups": [
    [
     "tech_lasers_3"
    ]
   ]
  },
  {
   "id": "tech_lasers_5",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "伽马激光",
   "en": "Gamma Lasers",
   "icon": "assets/wiki-icons/80ed411ff938f0e1.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：伽马激光、伽马光投射器、伽马眼光线"
   ],
   "groups": [
    [
     "tech_lasers_4"
    ]
   ]
  },
  {
   "id": "tech_repeatable_weapon_type_energy_damage",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "聚焦阵列",
   "en": "Focusing Arrays",
   "icon": "assets/wiki-icons/cc12ce26b26b079e.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "能量武器伤害：+5%"
   ],
   "groups": [
    [
     "tech_lasers_4"
    ]
   ]
  },
  {
   "id": "tech_disruptors_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "裂解炮",
   "en": "Disruptors",
   "icon": "assets/wiki-icons/b9de4710a5053509.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁部件：分子裂解炮、小型裂解炮、中型裂解炮"
   ],
   "groups": [
    [
     "tech_lasers_2"
    ]
   ]
  },
  {
   "id": "tech_disruptors_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "离子裂解炮",
   "en": "Ion Disruptors",
   "icon": "assets/wiki-icons/bf5d8ee68f66d5b2.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：离子分子裂解炮、小型离子裂解炮、中型离子裂解炮"
   ],
   "groups": [
    [
     "tech_disruptors_1"
    ]
   ]
  },
  {
   "id": "tech_disruptors_3",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "相位裂解炮",
   "en": "Phase Disruptors",
   "icon": "assets/wiki-icons/b6b6427a79702294.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：相位分子裂解炮、小型相位裂解炮、中型相位裂解炮"
   ],
   "groups": [
    [
     "tech_disruptors_2"
    ]
   ]
  },
  {
   "id": "tech_plasma_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "等离子发射器",
   "en": "Plasma Throwers",
   "icon": "assets/wiki-icons/c8d3a6b5c1fc910c.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型生物等离子喷射炮、中型生物等离子喷射炮、大型生物等离子喷射炮、小型等离子发射器、中型等离子发射器、大型等离子发射器、生物等离子喷射炮"
   ],
   "groups": [
    [
     "tech_lasers_2"
    ]
   ]
  },
  {
   "id": "tech_plasma_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "等离子加速器",
   "en": "Plasma Accelerators",
   "icon": "assets/wiki-icons/1bf83e35b0692da9.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型生物等离子加速炮、中型生物等离子加速炮、大型生物等离子加速炮、小型等离子加速炮、中型等离子加速炮、大型等离子加速炮、生物等离子加速炮"
   ],
   "groups": [
    [
     "tech_plasma_1"
    ]
   ]
  },
  {
   "id": "tech_plasma_3",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "等离子加农炮",
   "en": "Plasma Cannons",
   "icon": "assets/wiki-icons/81920303ac810ee6.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型生物等离子加农炮、中型生物等离子加农炮、大型生物等离子加农炮、小型等离子加农炮、中型等离子加农炮、大型等离子加农炮、生物等离子加农炮"
   ],
   "groups": [
    [
     "tech_plasma_2"
    ]
   ]
  },
  {
   "id": "tech_repeatable_weapon_type_energy_fire_rate",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "快速冷却剂",
   "en": "Flash Coolant",
   "icon": "assets/wiki-icons/3f3ef735d9d0dfb8.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "能量武器射速：+5%"
   ],
   "groups": [
    [
     "tech_lasers_2"
    ]
   ]
  },
  {
   "id": "tech_hyper_drive_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 0,
   "name": "超空间移动",
   "en": "Hyperspace Travel",
   "icon": "assets/wiki-icons/682b4df7334a2863.png",
   "cost": 750,
   "weight": 0,
   "factor": 1000,
   "start": true,
   "desc": [
    "解锁部件：超空间引擎 I、生物超空间场 I"
   ],
   "groups": []
  },
  {
   "id": "tech_ftl_inhibitor",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "超光速抑制",
   "en": "FTL Inhibition",
   "icon": "assets/wiki-icons/f67845b54ab4e1dc.png",
   "cost": 2000,
   "weight": 85,
   "factor": 4,
   "desc": [
    "解锁特性：行星超光速抑制器",
    "解锁部件：超光速抑制器"
   ],
   "groups": [
    [
     "tech_hyper_drive_1"
    ]
   ]
  },
  {
   "id": "tech_hyper_drive_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "超空间航道突破点",
   "en": "Hyperlane Breach Points",
   "icon": "assets/wiki-icons/780fb1346f4ebc19.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "自动重新安置几率：+25%",
    "解锁部件：超空间引擎 II、生物超空间场 II",
    "解锁恒星基地建筑：运输枢纽"
   ],
   "groups": [
    [
     "tech_hyper_drive_1"
    ]
   ]
  },
  {
   "id": "tech_wormhole_stabilization",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "虫洞稳定",
   "en": "Wormhole Stabilization",
   "icon": "assets/symbols/tech_wormhole_stabilization.svg",
   "cost": 4000,
   "weight": 65,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁特性：虫洞航行"
   ],
   "groups": [
    [
     "tech_hyper_drive_2"
    ]
   ]
  },
  {
   "id": "tech_dyson_gun",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 3,
   "name": "星际大炮",
   "en": "Stellar Cannon",
   "icon": "assets/symbols/tech_dyson_gun.svg",
   "cost": 6000,
   "weight": 50,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁巨型结构：星际大炮及其三个升级阶段"
   ],
   "groups": [
    [
     "tech_wormhole_stabilization"
    ],
    [
     "tech_lasers_3"
    ]
   ]
  },
  {
   "id": "tech_hyper_drive_3",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "超空间滑流",
   "en": "Hyperspace Slipstreams",
   "icon": "assets/wiki-icons/eb3ee60e8981df69.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "自动重新安置几率：+25%",
    "解锁部件：超空间引擎 III、生物超空间场 III",
    "解锁法令：网道迁移"
   ],
   "groups": [
    [
     "tech_hyper_drive_2"
    ]
   ]
  },
  {
   "id": "tech_gateway_activation",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "星门激活",
   "en": "Gateway Activation",
   "icon": "assets/symbols/tech_gateway_activation.svg",
   "cost": 12000,
   "weight": 35,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁特性：星门航行"
   ],
   "groups": [
    [
     "tech_hyper_drive_3"
    ]
   ]
  },
  {
   "id": "tech_gateway_construction",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "星门建造",
   "en": "Gateway Construction",
   "icon": "assets/symbols/tech_gateway_construction.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁特性：星门建造"
   ],
   "groups": [
    [
     "tech_gateway_activation"
    ],
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_hyper_relays",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "超空间中继器",
   "en": "Hyper Relays",
   "icon": "assets/symbols/tech_hyper_relays.svg",
   "cost": 3000,
   "weight": 70,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁特性：超空间中继器建设",
    "解锁法令：中继器联网"
   ],
   "groups": [
    [
     "tech_hyper_drive_2"
    ]
   ]
  },
  {
   "id": "tech_arc_emitter_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "电弧发射器",
   "en": "Arc Emitters",
   "icon": "assets/wiki-icons/cbfd63dc30abdb36.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：雷霆喷涌、电弧发射器",
    "解锁恒星基地模块：电弧挂载"
   ],
   "groups": [
    [
     "tech_disruptors_3"
    ],
    [
     "tech_battleships",
     "tech_stingers"
    ]
   ]
  },
  {
   "id": "tech_arc_emitter_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "聚能电弧发射器",
   "en": "Focused Arc Emitters",
   "icon": "assets/wiki-icons/c76da96345bc3092.png",
   "cost": 12000,
   "weight": 35,
   "desc": [
    "解锁部件：雷霆射流、聚能电弧发射器"
   ],
   "groups": [
    [
     "tech_arc_emitter_1"
    ]
   ]
  },
  {
   "id": "tech_quantum_catapult",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "量子弹弓",
   "en": "Quantum Catapult",
   "icon": "assets/symbols/tech_quantum_catapult.svg",
   "cost": 8000,
   "weight": 50,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "解锁巨型结构：量子弹弓基址、量子弹弓单阵列、量子弹弓双排扭力透镜、量子弹弓"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_singularity_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "三级奇点",
   "en": "Class-3 Singularity",
   "icon": "assets/symbols/tech_fe_singularity_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：三级奇点"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_singularity_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "四级奇点",
   "en": "Class-4 Singularity",
   "icon": "assets/symbols/tech_fe_singularity_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：四级奇点"
   ],
   "groups": [
    [
     "tech_fe_singularity_1"
    ]
   ]
  },
  {
   "id": "tech_gravity_wells",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "重力陷阱",
   "en": "Gravity Snares",
   "icon": "assets/wiki-icons/b228bee2e2b7f390.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁特性：重力陷阱",
    "解锁恒星基地模块：轨道生态园储箱、生态园储箱"
   ],
   "groups": []
  },
  {
   "id": "tech_gravity_snare_capacity_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "微型奇点强化",
   "en": "Micro Singularity Enhancements",
   "icon": "assets/wiki-icons/0a1117ae1e6c110b.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "兽群捕获数量：+1",
    "兽群捕获率：+5%"
   ],
   "groups": [
    [
     "tech_gravity_wells"
    ]
   ]
  },
  {
   "id": "tech_gravity_snare_capacity_2",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "重力操纵优化",
   "en": "Gravity Manipulation Optimization",
   "icon": "assets/symbols/tech_gravity_snare_capacity_2.svg",
   "cost": 4000,
   "weight": 65,
   "rare": true,
   "desc": [
    "兽群捕获数量：+1",
    "兽群捕获率：+5%"
   ],
   "groups": [
    [
     "tech_gravity_snare_capacity_1"
    ]
   ]
  },
  {
   "id": "tech_gravity_snare_capacity_3",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 4,
   "name": "收容系统改进",
   "en": "Containment System Improvement",
   "icon": "assets/symbols/tech_gravity_snare_capacity_3.svg",
   "cost": 8000,
   "weight": 45,
   "rare": true,
   "desc": [
    "兽群捕获数量：+1",
    "兽群捕获率：+5%"
   ],
   "groups": [
    [
     "tech_gravity_snare_capacity_2"
    ]
   ]
  },
  {
   "id": "tech_alien_cloning",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "人工繁育",
   "en": "Artificial Breeding",
   "icon": "assets/wiki-icons/a8d5f896a315eb40.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁功能：护卫舰尺寸太空兽群克隆",
    "解锁特性：太空兽群繁育政策"
   ],
   "groups": [
    [
     "tech_gravity_wells"
    ]
   ]
  },
  {
   "id": "tech_improved_incubators",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "改进孵化器",
   "en": "Improved Incubators",
   "icon": "assets/wiki-icons/02cd4ffb54a1cc28.png",
   "cost": 2000,
   "weight": 65,
   "desc": [
    "解锁功能：驱逐舰尺寸太空兽群克隆"
   ],
   "groups": [
    [
     "tech_alien_cloning"
    ]
   ]
  },
  {
   "id": "tech_metabolic_gases",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "代谢气体",
   "en": "Metabolic Gases",
   "icon": "assets/wiki-icons/ca97876fe732f112.png",
   "cost": 4000,
   "weight": 45,
   "desc": [
    "解锁功能：战列舰尺寸太空兽群克隆"
   ],
   "groups": [
    [
     "tech_improved_incubators"
    ]
   ]
  },
  {
   "id": "tech_controlled_mutations",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "可控变异",
   "en": "Controlled Mutations",
   "icon": "assets/wiki-icons/beb6f3c1ee78e7a4.png",
   "cost": 2500,
   "weight": 2500,
   "desc": [
    "可用变异槽：+3",
    "解锁特性：太空兽群变异"
   ],
   "groups": [
    [
     "tech_alien_cloning"
    ]
   ]
  },
  {
   "id": "tech_controlled_mutations_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "先进可控变异",
   "en": "Advanced Controlled Mutations",
   "icon": "assets/wiki-icons/70d7a1a43c0de0c8.png",
   "cost": 10000,
   "weight": 10000,
   "desc": [
    "可用变异槽：+3",
    "解锁功能：特有变异"
   ],
   "groups": [
    [
     "tech_controlled_mutations"
    ]
   ]
  },
  {
   "id": "tech_mine_volatile_motes",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "微粒稳定化",
   "en": "Mote Stabilization",
   "icon": "assets/wiki-icons/9d7b35dc20fb9a80.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "解锁特化：易爆微粒收获",
    "解锁法令：易爆微粒式土地清理、爆破性网格复原、高爆弹药、高爆炸药、高爆反应装甲",
    "解锁建筑：微粒捕获阱"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_energy_lance_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "粒子光矛",
   "en": "Particle Lances",
   "icon": "assets/wiki-icons/3ba8907bf27196ee.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：粒子光束、粒子光矛",
    "解锁恒星基地模块：光矛挂载"
   ],
   "groups": [
    [
     "tech_lasers_4"
    ],
    [
     "tech_battleships",
     "tech_stingers"
    ]
   ]
  },
  {
   "id": "tech_energy_lance_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "快子光矛",
   "en": "Tachyon Lances",
   "icon": "assets/wiki-icons/083516bc3be27bf1.png",
   "cost": 12000,
   "weight": 35,
   "desc": [
    "解锁部件：快子光束、快子光矛"
   ],
   "groups": [
    [
     "tech_energy_lance_1"
    ],
    [
     "tech_lasers_5"
    ]
   ]
  },
  {
   "id": "tech_astral_harvesting",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "星界采收",
   "en": "Astral Harvesting",
   "icon": "assets/wiki-icons/5ce703b4d0a6b769.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁特性：星界行动",
    "揭示资源：星界丝缕"
   ],
   "groups": []
  },
  {
   "id": "tech_power_plant_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 0,
   "name": "高能电容器",
   "en": "High-Energy Capacitors",
   "icon": "assets/wiki-icons/2bf92f8fbd57e432.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：发电园区、传导工程复合体"
   ],
   "groups": []
  },
  {
   "id": "tech_power_plant_2",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 1,
   "name": "力场调制",
   "en": "Field Modulation",
   "icon": "assets/wiki-icons/dba9b06fb67c2879.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "技工产出的能量币：+5%",
    "解锁建筑：变继电综合体"
   ],
   "groups": [
    [
     "tech_power_plant_1"
    ]
   ]
  },
  {
   "id": "tech_power_plant_3",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "量子能态",
   "en": "Quantum Energy States",
   "icon": "assets/wiki-icons/5d08b4b8e757b799.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "技工产出的能量币：+5%",
    "解锁建筑：等离子约束阵列"
   ],
   "groups": [
    [
     "tech_power_plant_2"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_tile_energy_output",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "超导应用",
   "en": "Applied Superconductivity",
   "icon": "assets/wiki-icons/39d8b612ec00229d.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "岗位产出的能量币：+5%"
   ],
   "groups": [
    [
     "tech_power_plant_3"
    ]
   ]
  },
  {
   "id": "tech_power_plant_4",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "量子场操控",
   "en": "Quantum Field Manipulation",
   "icon": "assets/wiki-icons/c10a0416d7160b13.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "技工产出的能量币：+5%",
    "解锁建筑：行星中枢"
   ],
   "groups": [
    [
     "tech_power_plant_3"
    ]
   ]
  },
  {
   "id": "tech_power_hub_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 1,
   "name": "全球能源管理",
   "en": "Global Energy Management",
   "icon": "assets/wiki-icons/2a544d415b598e39.png",
   "cost": 1500,
   "weight": 90,
   "factor": 2,
   "desc": [
    "解锁特化：能源发电",
    "解锁法令：电量补贴",
    "解锁建筑：输电网络、叶绿体透镜阵列"
   ],
   "groups": [
    [
     "tech_power_plant_2"
    ]
   ]
  },
  {
   "id": "tech_power_hub_2",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "行星电力网",
   "en": "Planetary Power Grid",
   "icon": "assets/wiki-icons/2945bed8f8abe206.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁建筑：能源中枢、叶绿包囊",
    "解锁恒星基地建筑：超导线圈、平流层离子化电热丝"
   ],
   "groups": [
    [
     "tech_power_hub_1"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_shields_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 0,
   "name": "偏射盾",
   "en": "Deflectors",
   "icon": "assets/wiki-icons/ea6a17726ca5b92c.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：小型偏射肌体、中型偏射肌体、大型偏射肌体、小型偏射盾、中型偏射盾、大型偏射盾、能量上皮",
    "解锁恒星基地建筑：护盾阵列"
   ],
   "groups": []
  },
  {
   "id": "tech_shields_2",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 1,
   "name": "改良偏射盾",
   "en": "Improved Deflectors",
   "icon": "assets/wiki-icons/607d7c48eb59431e.png",
   "cost": 1500,
   "weight": 90,
   "factor": 1.25,
   "desc": [
    "陆军生命值：+5%",
    "解锁部件：小型改良偏射肌体、中型改良偏射肌体、大型改良偏射肌体、小型改良偏射盾、中型改良偏射盾、大型改良偏射盾、改进能量上皮",
    "解锁特化：护盾超频器"
   ],
   "groups": [
    [
     "tech_shields_1"
    ]
   ]
  },
  {
   "id": "tech_cloaking_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "基础隐形场",
   "en": "Basic Cloaking Fields",
   "icon": "assets/symbols/tech_cloaking_1.svg",
   "cost": 3000,
   "weight": 70,
   "rare": true,
   "desc": [
    "解锁部件：基础隐形场发生器",
    "解锁特性：主动侦察",
    "解锁法令：黑曜石之纱",
    "解锁恒星基地模块：匿踪力场、隐形场发生器"
   ],
   "groups": [
    [
     "tech_shields_2"
    ]
   ]
  },
  {
   "id": "tech_cloaking_2",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "高级隐形场",
   "en": "Advanced Cloaking Fields",
   "icon": "assets/symbols/tech_cloaking_2.svg",
   "cost": 6000,
   "weight": 50,
   "rare": true,
   "desc": [
    "解锁部件：先进隐形场发生器"
   ],
   "groups": [
    [
     "tech_cloaking_1"
    ],
    [
     "tech_shields_3"
    ]
   ]
  },
  {
   "id": "tech_cloaking_3",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 4,
   "name": "精英隐形场",
   "en": "Elite Cloaking Fields",
   "icon": "assets/symbols/tech_cloaking_3.svg",
   "cost": 12000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：精英隐形场发生器"
   ],
   "groups": [
    [
     "tech_cloaking_2"
    ],
    [
     "tech_shields_4"
    ]
   ]
  },
  {
   "id": "tech_cloaking_dark_matter",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "暗物质隐形场",
   "en": "Dark Matter Cloaking Fields",
   "icon": "assets/symbols/tech_cloaking_dark_matter.svg",
   "cost": 70000,
   "weight": 25,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁部件：暗物质隐形场发生器"
   ],
   "groups": [
    [
     "tech_cloaking_3"
    ],
    [
     "tech_dark_matter_deflector"
    ]
   ]
  },
  {
   "id": "tech_shields_3",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "护盾",
   "en": "Shields",
   "icon": "assets/wiki-icons/1911c2c4b81c3e10.png",
   "cost": 3000,
   "weight": 70,
   "factor": 1.25,
   "desc": [
    "陆军生命值：+5%",
    "解锁部件：小型护盾肌体、中型护盾肌体、大型护盾肌体、小型护盾、中型护盾、大型护盾、高能皮肤"
   ],
   "groups": [
    [
     "tech_shields_2"
    ]
   ]
  },
  {
   "id": "tech_shield_rechargers_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "护盾电容",
   "en": "Shield Capacitors",
   "icon": "assets/wiki-icons/b688306621659f5a.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁部件：护盾电容"
   ],
   "groups": [
    [
     "tech_shields_3"
    ]
   ]
  },
  {
   "id": "tech_shield_hardeners_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "护盾硬化",
   "en": "Shield Hardening",
   "icon": "assets/wiki-icons/215551c4445942bc.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁部件：护盾硬化器、能量场增强器",
    "解锁恒星基地建筑：护盾硬化"
   ],
   "groups": [
    [
     "tech_shield_rechargers_1"
    ],
    [
     "tech_exotic_gases"
    ]
   ]
  },
  {
   "id": "tech_shield_hardeners_2",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "先进护盾硬化",
   "en": "Advanced Shield Hardening",
   "icon": "assets/wiki-icons/21d3e1d8174a76eb.png",
   "cost": 24000,
   "weight": 20,
   "desc": [
    "解锁部件：先进护盾硬化器、改良能量场增强器"
   ],
   "groups": [
    [
     "tech_shield_hardeners_1"
    ],
    [
     "tech_mine_zro"
    ]
   ]
  },
  {
   "id": "tech_shields_4",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "先进护盾",
   "en": "Advanced Shields",
   "icon": "assets/wiki-icons/301f53164c1ba795.png",
   "cost": 6000,
   "weight": 50,
   "factor": 1.25,
   "desc": [
    "陆军生命值：+5%",
    "解锁部件：小型先进护盾肌体、中型先进护盾肌体、大型先进护盾肌体、小型先进护盾、中型先进护盾、大型先进护盾、先进高能皮肤"
   ],
   "groups": [
    [
     "tech_shields_3"
    ]
   ]
  },
  {
   "id": "tech_shields_5",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 4,
   "name": "超级护盾",
   "en": "Hyper Shields",
   "icon": "assets/wiki-icons/37fc279c88d2c9e4.png",
   "cost": 12000,
   "weight": 35,
   "factor": 1.25,
   "desc": [
    "陆军生命值：+5%",
    "解锁部件：小型超级护盾肌体、中型超级护盾肌体、大型超级护盾肌体、小型高能护盾、中型高能护盾、大型高能护盾、超高能皮肤"
   ],
   "groups": [
    [
     "tech_shields_4"
    ]
   ]
  },
  {
   "id": "tech_dark_matter_deflector",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "暗物质偏导护盾",
   "en": "Dark Matter Deflectors",
   "icon": "assets/symbols/tech_dark_matter_deflector.svg",
   "cost": 70000,
   "weight": 1,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁部件：小型暗物质护盾肌体、中型暗物质护盾肌体、大型暗物质护盾肌体、小型暗物质偏导护盾、中型暗物质偏导护盾、大型暗物质偏导护盾、暗物质能量上皮"
   ],
   "groups": [
    [
     "tech_shields_5"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_shield_output",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "护盾数律分析",
   "en": "Shield Harmonics",
   "icon": "assets/wiki-icons/9f6f1d2a60cbd45b.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "护盾承受值：+5%"
   ],
   "groups": [
    [
     "tech_shields_4"
    ]
   ]
  },
  {
   "id": "tech_planetary_shield_generator",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "行星护盾",
   "en": "Planetary Shields",
   "icon": "assets/symbols/tech_planetary_shield_generator.svg",
   "cost": 4000,
   "weight": 65,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁建筑：行星护盾生成器、行星护盾天幕",
    "解锁恒星基地建筑：护盾增幅器、轨道护盾产生器"
   ],
   "groups": [
    [
     "tech_shields_3"
    ]
   ]
  },
  {
   "id": "tech_pd_tracking_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 0,
   "name": "主动反制",
   "en": "Active Countermeasures",
   "icon": "assets/wiki-icons/91ea3640a0204a7e.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：哨卫拍炮、哨兵点防御、哨卫啐炮",
    "解锁恒星基地模块：点防御炮台"
   ],
   "groups": []
  },
  {
   "id": "tech_pd_tracking_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "互联支援系统",
   "en": "Interlinked Support Systems",
   "icon": "assets/wiki-icons/1100671d9fa5740c.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁部件：屏障拍炮、屏障点防御、屏障啐炮"
   ],
   "groups": [
    [
     "tech_pd_tracking_1"
    ]
   ]
  },
  {
   "id": "tech_pd_tracking_3",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "预测算法",
   "en": "Predictive Algorithms",
   "icon": "assets/wiki-icons/9ed3a247ba824354.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：守护者拍炮、守护者点防御、守护者啐炮"
   ],
   "groups": [
    [
     "tech_pd_tracking_2"
    ]
   ]
  },
  {
   "id": "tech_basic_science_lab_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 0,
   "name": "科学方法",
   "en": "Scientific Method",
   "icon": "assets/wiki-icons/597e5a416d5f097f.png",
   "cost": 500,
   "weight": 0,
   "factor": 1000,
   "start": true,
   "desc": [
    "解锁建筑：研究实验室、实验研究所"
   ],
   "groups": []
  },
  {
   "id": "tech_physics_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 1,
   "name": "量子计算",
   "en": "Quantum Computing",
   "icon": "assets/wiki-icons/6299b9c8e1b544f6.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁特化：高能粒子加速器",
    "解锁建筑：场动力学中心"
   ],
   "groups": [
    [
     "tech_basic_science_lab_1"
    ]
   ]
  },
  {
   "id": "tech_physics_2",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "统一场理论",
   "en": "Unified Field Theory",
   "icon": "assets/wiki-icons/e7ff0c751f5a199a.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁建筑：量子关联学辅楼"
   ],
   "groups": [
    [
     "tech_physics_1"
    ]
   ]
  },
  {
   "id": "tech_physics_3",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "量子重力波",
   "en": "Quantum Gravitational Waves",
   "icon": "assets/wiki-icons/a90c33b2f3f9385a.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "解锁建筑：基础科研枢纽"
   ],
   "groups": [
    [
     "tech_physics_2"
    ]
   ]
  },
  {
   "id": "tech_administrative_ai",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "管理型人工智能",
   "en": "Administrative AI",
   "icon": "assets/wiki-icons/e480f9ca66ba4ceb.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "研究速度：+5%",
    "研究人员的维护费：+5%"
   ],
   "groups": [
    [
     "tech_basic_science_lab_1"
    ]
   ]
  },
  {
   "id": "tech_combat_computers_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "特种作战计算机",
   "en": "Specialized Combat Computers",
   "icon": "assets/wiki-icons/5fe19eec8db21cb8.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁部件：基础作战电脑",
    "生物舰船部件：神经植入体"
   ],
   "groups": [
    [
     "tech_administrative_ai"
    ]
   ]
  },
  {
   "id": "tech_auxiliary_fire_control",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "辅助火控",
   "en": "Auxiliary Fire-control",
   "icon": "assets/wiki-icons/7bc54f1589c22441.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁部件：人工火控直觉、辅助火控"
   ],
   "groups": [
    [
     "tech_combat_computers_1"
    ]
   ]
  },
  {
   "id": "tech_combat_computers_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "拓展战斗算法",
   "en": "Extended Combat Algorithms",
   "icon": "assets/wiki-icons/9e89c1013df6599b.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：高级作战电脑",
    "生物舰船部件：先进神经植入体"
   ],
   "groups": [
    [
     "tech_combat_computers_1"
    ],
    [
     "tech_self_aware_logic"
    ]
   ]
  },
  {
   "id": "tech_combat_computers_3",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "智慧战斗模拟",
   "en": "Sapient Combat Simulations",
   "icon": "assets/symbols/tech_combat_computers_3.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁部件：智慧作战电脑",
    "生物舰船部件：智慧神经植入体"
   ],
   "groups": [
    [
     "tech_combat_computers_2"
    ],
    [
     "tech_sapient_ai"
    ]
   ]
  },
  {
   "id": "tech_combat_computers_autonomous",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "自律舰船智能",
   "en": "Autonomous Ship Intellects",
   "icon": "assets/symbols/tech_combat_computers_autonomous.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：自主舰船智能",
    "生物舰船部件：自动神经植入体"
   ],
   "groups": [
    [
     "tech_combat_computers_2"
    ]
   ]
  },
  {
   "id": "tech_cryostasis_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "自动化殖民船",
   "en": "Automated Colony Ships",
   "icon": "assets/wiki-icons/6572e46ee8f3a0d0.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "殖民地发展速度：+50%"
   ],
   "groups": [
    [
     "tech_administrative_ai"
    ],
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_cryostasis_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "自我意识殖民船",
   "en": "Self-Aware Colony Ships",
   "icon": "assets/wiki-icons/3e5c89696ceb582a.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "殖民地发展速度：+50%"
   ],
   "groups": [
    [
     "tech_cryostasis_1"
    ],
    [
     "tech_self_aware_logic"
    ]
   ]
  },
  {
   "id": "tech_consumer_good_refinement_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "市场分析算法",
   "en": "Market Analysis Algorithms",
   "icon": "assets/wiki-icons/09cb617ac2e4432b.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "工匠产出的资源：+5%"
   ],
   "groups": [
    [
     "tech_administrative_ai"
    ],
    [
     "tech_luxuries_1"
    ]
   ]
  },
  {
   "id": "tech_consumer_good_refinement_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "预测消费",
   "en": "Predictive Consumerism",
   "icon": "assets/wiki-icons/6addf65f15f2d057.png",
   "cost": 8000,
   "weight": 45,
   "factor": 2,
   "desc": [
    "工匠产出的资源：+5%"
   ],
   "groups": [
    [
     "tech_consumer_good_refinement_1"
    ],
    [
     "tech_self_aware_logic"
    ],
    [
     "tech_luxuries_2"
    ]
   ]
  },
  {
   "id": "tech_self_aware_logic",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "自我演化逻辑",
   "en": "Self-Evolving Logic",
   "icon": "assets/wiki-icons/84ef1c756b1109ae.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "备选科技：+1"
   ],
   "groups": [
    [
     "tech_administrative_ai"
    ]
   ]
  },
  {
   "id": "tech_positronic_implants",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "正电子脑植入体",
   "en": "Positronic Implants",
   "icon": "assets/wiki-icons/78f84b84ef77c9aa.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "研究速度：+5%",
    "研究人员的维护费：+5%"
   ],
   "groups": [
    [
     "tech_self_aware_logic"
    ]
   ]
  },
  {
   "id": "tech_sapient_ai",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "正电子人工智能",
   "en": "Positronic AI",
   "icon": "assets/wiki-icons/7c17c4237a678b4b.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "研究速度：+5%",
    "研究人员的维护费：+5%"
   ],
   "groups": [
    [
     "tech_self_aware_logic"
    ]
   ]
  },
  {
   "id": "tech_synchronized_defences",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "同步防御",
   "en": "Synchronized Defenses",
   "icon": "assets/symbols/tech_synchronized_defences.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：防御网超级电脑"
   ],
   "groups": [
    [
     "tech_self_aware_logic"
    ]
   ]
  },
  {
   "id": "tech_basic_science_lab_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "外星材料实验室",
   "en": "Exotic Materials Labs",
   "icon": "assets/wiki-icons/aa2295630cdf5e4c.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁建筑：研究大楼、科研补给站、数据驱动理论研究所、异星科研包络、实验复合体"
   ],
   "groups": [
    [
     "tech_basic_science_lab_1"
    ]
   ]
  },
  {
   "id": "tech_global_research_initiative",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "跨行星研究倡议",
   "en": "Interplanetary Research Initiative",
   "icon": "assets/wiki-icons/af24cdf0cf035ffe.png",
   "cost": 4000,
   "weight": 65,
   "factor": 1.5,
   "desc": [
    "解锁建筑：研究中心、星球超级计算机、体感强化实验室"
   ],
   "groups": [
    [
     "tech_basic_science_lab_2"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_neuro_quantum_links",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "量子神经链接",
   "en": "Quantum Neuro-Links",
   "icon": "assets/wiki-icons/4c32bd972cc3f07b.png",
   "cost": 4000,
   "weight": 65,
   "factor": 1.5,
   "desc": [
    "专家人口资源产出：+2.5%"
   ],
   "groups": [
    [
     "tech_basic_science_lab_2"
    ],
    [
     "tech_integrated_cybernetics"
    ]
   ]
  },
  {
   "id": "tech_basic_science_lab_3",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "多维研究",
   "en": "Multi-Dimensional Studies",
   "icon": "assets/wiki-icons/a519f1f50654751e.png",
   "cost": 4000,
   "weight": 65,
   "factor": 2,
   "desc": [
    "解锁建筑：高级研究大楼、高级研究围场、实验中枢"
   ],
   "groups": [
    [
     "tech_basic_science_lab_2"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_subspace_drive",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 0,
   "name": "亚空间引擎",
   "en": "Subspace Drive",
   "icon": "assets/symbols/tech_subspace_drive.svg",
   "cost": 500,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "start": true,
   "desc": [
    "解锁部件：亚空间引擎",
    "解锁特性：跃迁航行"
   ],
   "groups": []
  },
  {
   "id": "tech_energy_torpedoes_1",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "质子发射器",
   "en": "Proton Launchers",
   "icon": "assets/wiki-icons/b008e1bd455079bd.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "解锁部件：质子喷射炮、质子发射器",
    "解锁恒星基地模块：粒子发射炮阵"
   ],
   "groups": [
    [
     "tech_lasers_4"
    ],
    [
     "tech_torpedoes_1",
     "tech_harbingers"
    ]
   ]
  },
  {
   "id": "tech_energy_torpedoes_2",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "中子发射器",
   "en": "Neutron Launchers",
   "icon": "assets/wiki-icons/b2f8a35c7a3e772c.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：中子喷射炮、中子发射器"
   ],
   "groups": [
    [
     "tech_energy_torpedoes_1"
    ]
   ]
  },
  {
   "id": "tech_fe_silo_1",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "皱缩空间仓库",
   "en": "Shrinkspace Depot",
   "icon": "assets/symbols/tech_fe_silo_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：皱缩空间仓库"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_silo_2",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "高维度仓库",
   "en": "Extra-Dimensional Depot",
   "icon": "assets/symbols/tech_fe_silo_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：高维度仓库"
   ],
   "groups": [
    [
     "tech_fe_silo_1"
    ]
   ]
  },
  {
   "id": "tech_starfire_cannon",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 4,
   "name": "星火炮",
   "en": "Starfire Cannon",
   "icon": "assets/symbols/tech_starfire_cannon.svg",
   "cost": 12000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁殖民地决议：在轨道上建造星火炮。",
    "将恒星辐射聚焦为束能武器，使敌舰过热瘫痪。"
   ],
   "groups": []
  },
  {
   "id": "tech_volatile_motes",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "易爆材料生产厂",
   "en": "Volatile Material Plants",
   "icon": "assets/wiki-icons/9d7b35dc20fb9a80.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "解锁建筑：化学厂、化学消化器",
    "解锁法令：易爆微粒式土地清理、爆破性网格复原、高爆弹药、高爆炸药、高爆反应装甲"
   ],
   "groups": [
    [
     "tech_basic_industry"
    ]
   ]
  },
  {
   "id": "tech_space_exploration",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 0,
   "name": "太空探索",
   "en": "Space Exploration",
   "icon": "assets/wiki-icons/87530889ebc59537.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁舰船类型：科研船",
    "解锁特性：科研船自动调查、自动科研科技",
    "解锁恒星基地模块：研究观测站"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_thesis",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "应用无限课题",
   "en": "Applied Infinity Thesis",
   "icon": "assets/symbols/tech_cosmogenesis_thesis.svg",
   "cost": 75000,
   "weight": 15,
   "danger": true,
   "desc": [
    "可重复研究，每次完成后尝试改变现实法则。"
   ],
   "groups": [],
   "levels": -1
  },
  {
   "id": "tech_space_science_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "零重力实验室",
   "en": "Zero-G Laboratories",
   "icon": "assets/wiki-icons/197bcb38aab1bb5f.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "研究站产出的资源：+10%"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_space_science_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "微型遏制力场",
   "en": "Miniature Containment Fields",
   "icon": "assets/wiki-icons/41d3fe7e35f8235b.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "研究站产出的资源：+10%"
   ],
   "groups": [
    [
     "tech_space_science_1"
    ]
   ]
  },
  {
   "id": "tech_space_science_3",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "量子探测器",
   "en": "Quantum Probes",
   "icon": "assets/wiki-icons/88287a7b7c588288.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "研究站产出的资源：+10%"
   ],
   "groups": [
    [
     "tech_space_science_2"
    ]
   ]
  },
  {
   "id": "tech_space_science_4",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "自主运行空间站协议",
   "en": "Autonomous Station Protocols",
   "icon": "assets/wiki-icons/9b96e484eed03888.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "研究站产出的资源：+10%"
   ],
   "groups": [
    [
     "tech_space_science_3"
    ]
   ]
  },
  {
   "id": "tech_space_science_5",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "多维分析",
   "en": "Multi-Dimensional Analysis",
   "icon": "assets/wiki-icons/68098ed50a79856c.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "研究站产出的资源：+10%"
   ],
   "groups": [
    [
     "tech_space_science_4"
    ]
   ]
  },
  {
   "id": "tech_automated_exploration",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "自动探索协议",
   "en": "Automated Exploration Protocols",
   "icon": "assets/wiki-icons/1ac78ebccff4856b.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "科研船调查速度：+25%"
   ],
   "groups": []
  },
  {
   "id": "tech_arkship_system_scanner",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "亚空间成像阵列",
   "en": "Subspace Imaging Array",
   "icon": "assets/symbols/tech_arkship_system_scanner.svg",
   "cost": 10000,
   "weight": 40,
   "rare": true,
   "desc": [
    "解锁合同类型：深度扫描",
    "解锁恒星基地模块：亚空间成像阵列"
   ],
   "groups": [
    [
     "tech_automated_exploration"
    ],
    [
     "tech_sensors_2"
    ],
    [
     "tech_arkship_tier_3"
    ]
   ]
  },
  {
   "id": "tech_lathe_overclocker",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "突触超频器",
   "en": "Synaptic Overclocker",
   "icon": "assets/symbols/tech_lathe_overclocker.svg",
   "cost": 30000,
   "weight": 30,
   "rare": true,
   "desc": [
    "解锁建筑：突触超频器"
   ],
   "groups": []
  },
  {
   "id": "tech_repeatable_reduced_building_cost",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "引力分析",
   "en": "Gravitational Analysis",
   "icon": "assets/wiki-icons/60abf03bb2457bbb.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": 5,
   "desc": [
    "建筑花费：-5%"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_lab_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "量子创新枢纽",
   "en": "Quantum Innovation Nexus",
   "icon": "assets/symbols/tech_fe_lab_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：量子创新枢纽"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_lab_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "超然创新部",
   "en": "Transcendental Innovation Department",
   "icon": "assets/symbols/tech_fe_lab_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：超然创新部"
   ],
   "groups": [
    [
     "tech_fe_lab_1"
    ]
   ]
  },
  {
   "id": "tech_dyson_swarm",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "戴森云",
   "en": "Dyson Swarm",
   "icon": "assets/symbols/tech_dyson_swarm.svg",
   "cost": 3000,
   "weight": 70,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "戴森云上限：+3",
    "解锁巨型结构：戴森云",
    "升级阶段：阵列、星座"
   ],
   "groups": []
  },
  {
   "id": "tech_archeology_lab",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "策展人考古实验室",
   "en": "Curator Archaeology Lab",
   "icon": "assets/symbols/tech_archeology_lab.svg",
   "cost": 2000,
   "weight": 85,
   "rare": true,
   "desc": [
    "异常现象发现机会：+10%",
    "异常现象研究速度：+25%",
    "解锁部件：策展人考古实验室"
   ],
   "groups": []
  },
  {
   "id": "tech_lathe_validator",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "突触验证器",
   "en": "Synaptic Validator",
   "icon": "assets/symbols/tech_lathe_validator.svg",
   "cost": 30000,
   "weight": 30,
   "rare": true,
   "desc": [
    "解锁建筑：突触验证器"
   ],
   "groups": []
  },
  {
   "id": "tech_curator_lab",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "策展人探索实验室",
   "en": "Curator Exploration Lab",
   "icon": "assets/symbols/tech_curator_lab.svg",
   "cost": 2000,
   "weight": 85,
   "rare": true,
   "desc": [
    "科研船调查速度：+33%",
    "解锁部件：策展人探索实验室"
   ],
   "groups": []
  },
  {
   "id": "tech_lathe_resonator",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "突触共振器",
   "en": "Synaptic Resonator",
   "icon": "assets/symbols/tech_lathe_resonator.svg",
   "cost": 30000,
   "weight": 30,
   "rare": true,
   "desc": [
    "解锁建筑：突触共振器"
   ],
   "groups": []
  },
  {
   "id": "tech_sensors_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "重力传感器",
   "en": "Gravitic Sensors",
   "icon": "assets/wiki-icons/ddab02be866c0de2.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁部件：重力传感器",
    "解锁恒星基地模块：先进传感阵列",
    "解锁恒星基地建筑：监听哨站"
   ],
   "groups": []
  },
  {
   "id": "tech_detection_array",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "探测阵列",
   "en": "Detection Array",
   "icon": "assets/symbols/tech_detection_array.svg",
   "cost": 3000,
   "weight": 70,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：探测阵列",
    "解锁恒星基地模块：探测阵列"
   ],
   "groups": [
    [
     "tech_sensors_2"
    ]
   ]
  },
  {
   "id": "tech_dark_matter_detection",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "暗物质探测",
   "en": "Dark Matter Detection",
   "icon": "assets/symbols/tech_dark_matter_detection.svg",
   "cost": 24000,
   "weight": 20,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：暗物质共振室"
   ],
   "groups": [
    [
     "tech_detection_array"
    ],
    [
     "tech_mine_dark_matter"
    ]
   ]
  },
  {
   "id": "tech_assisted_detection",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "先进探测算法",
   "en": "Advanced Detection Algorithms",
   "icon": "assets/symbols/tech_assisted_detection.svg",
   "cost": 3000,
   "weight": 70,
   "rare": true,
   "desc": [
    "解锁特性：协助隐形探测"
   ],
   "groups": [
    [
     "tech_detection_array"
    ]
   ]
  },
  {
   "id": "tech_experimental_subspace_navigation",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "试验性超空间导航",
   "en": "Speculative Hyperlane Breaching",
   "icon": "assets/symbols/tech_experimental_subspace_navigation.svg",
   "cost": 3000,
   "weight": 75,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁特性：试验性亚空间导航"
   ],
   "groups": [
    [
     "tech_sensors_2"
    ]
   ]
  },
  {
   "id": "tech_science_arkship",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "科研方舟",
   "en": "Scientific Arkships",
   "icon": "assets/wiki-icons/2eebf6dc58672f9d.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁方舟舰规划类型：科研"
   ],
   "groups": [
    [
     "tech_sensors_2"
    ],
    [
     "tech_arkship_construction"
    ]
   ]
  },
  {
   "id": "tech_sensors_3",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "亚空间传感器",
   "en": "Subspace Sensors",
   "icon": "assets/wiki-icons/66492d5efe8d289d.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：亚空间传感器",
    "解锁恒星基地模块：观星站、维度神庙",
    "解锁恒星基地建筑：观星站、维度神庙"
   ],
   "groups": [
    [
     "tech_sensors_2"
    ]
   ]
  },
  {
   "id": "tech_sensors_4",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "快子传感器",
   "en": "Tachyon Sensors",
   "icon": "assets/wiki-icons/2c93e68872243f88.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：快子传感器"
   ],
   "groups": [
    [
     "tech_sensors_3"
    ]
   ]
  },
  {
   "id": "tech_mine_dark_matter",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "暗物质收集",
   "en": "Dark Matter Drawing",
   "icon": "assets/wiki-icons/0f653fdf34ca8eb6.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "揭示资源：暗物质"
   ],
   "groups": [
    [
     "tech_sensors_4"
    ]
   ]
  },
  {
   "id": "tech_arkship_stellar_igniter",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 4,
   "name": "恒星引擎",
   "en": "Stellar Engine",
   "icon": "assets/symbols/tech_arkship_stellar_igniter.svg",
   "cost": 10000,
   "weight": 40,
   "rare": true,
   "desc": [
    "解锁合同类型：点星器",
    "解锁恒星基地模块：恒星引擎"
   ],
   "groups": [
    [
     "tech_mine_dark_matter"
    ],
    [
     "tech_arkship_tier_3"
    ]
   ]
  },
  {
   "id": "tech_mine_zro",
   "domain": "society",
   "area": "society",
   "category": "灵能学",
   "tier": 3,
   "name": "蒸馏泽珞",
   "en": "Zro Distillation",
   "icon": "assets/symbols/tech_mine_zro.svg",
   "cost": 5000,
   "weight": 60,
   "rare": true,
   "desc": [
    "解锁建筑：虚境观测中心",
    "揭示资源：泽珞"
   ],
   "groups": [
    [
     "tech_sensors_3"
    ]
   ]
  },
  {
   "id": "tech_synth_queen_knowledge",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "塞塔娜之思",
   "en": "Cetana's Thought",
   "icon": "assets/symbols/tech_synth_queen_knowledge.svg",
   "cost": 16000,
   "weight": 30,
   "rare": true,
   "desc": [
    "研究速度：+20%"
   ],
   "groups": []
  },
  {
   "id": "tech_basic_health",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 0,
   "name": "医疗护理",
   "en": "Medical Care",
   "icon": "assets/wiki-icons/0beb15b23b5949f0.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：医疗中心"
   ],
   "groups": []
  },
  {
   "id": "tech_frontier_health",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "基因健康保障",
   "en": "Genetic Healthcare",
   "icon": "assets/wiki-icons/977976b8c229809f.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁建筑：基因诊所"
   ],
   "groups": [
    [
     "tech_basic_health"
    ],
    [
     "tech_genome_mapping"
    ]
   ]
  },
  {
   "id": "tech_frontier_hospital",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "细胞修复",
   "en": "Cyto-Revitalization",
   "icon": "assets/wiki-icons/c4e24bd7d767bfda.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁建筑：细胞修复中心"
   ],
   "groups": [
    [
     "tech_frontier_health"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_industrial_farming",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 0,
   "name": "农业工业化",
   "en": "Industrial Agriculture",
   "icon": "assets/wiki-icons/429c743651976c6e.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：作物发育中心"
   ],
   "groups": []
  },
  {
   "id": "tech_bio_reactor",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "生物反应堆",
   "en": "Bio-Reactor",
   "icon": "assets/symbols/tech_bio_reactor.svg",
   "cost": 1000,
   "weight": 100,
   "factor": 0.1,
   "rare": true,
   "desc": [
    "解锁建筑：生物反应堆"
   ],
   "groups": [
    [
     "tech_industrial_farming"
    ]
   ]
  },
  {
   "id": "tech_bio_reactor_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "先进生物反应堆",
   "en": "Advanced Bio-Reactor",
   "icon": "assets/symbols/tech_bio_reactor_2.svg",
   "cost": 2000,
   "weight": 85,
   "factor": 0.1,
   "rare": true,
   "desc": [
    "解锁建筑：先进生物反应堆"
   ],
   "groups": [
    [
     "tech_bio_reactor"
    ]
   ]
  },
  {
   "id": "tech_eco_simulation",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "生态模拟",
   "en": "Eco Simulation",
   "icon": "assets/wiki-icons/96a73dfa63694dfd.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "农夫产出的食物：+5%",
    "解锁建筑：土壤回收中心"
   ],
   "groups": [
    [
     "tech_industrial_farming"
    ]
   ]
  },
  {
   "id": "tech_food_processing_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "食品加工",
   "en": "Food Processing",
   "icon": "assets/wiki-icons/cc9e8c3d0bfafa0e.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "解锁特化：食物聚焦、方舟水培舱",
    "解锁法令：农业补贴",
    "解锁建筑：食物加工厂、巨型梯田"
   ],
   "groups": [
    [
     "tech_eco_simulation"
    ]
   ]
  },
  {
   "id": "tech_food_processing_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "高级食品加工",
   "en": "Advanced Food Processing",
   "icon": "assets/wiki-icons/4333339b16734f5d.png",
   "cost": 4000,
   "weight": 65,
   "factor": 2,
   "desc": [
    "解锁建筑：食物处理中心、森林学种植园",
    "解锁恒星基地建筑：气候优化控制站、气候优化站"
   ],
   "groups": [
    [
     "tech_food_processing_1"
    ]
   ]
  },
  {
   "id": "tech_gene_crops",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "转基因作物",
   "en": "Gene Crops",
   "icon": "assets/wiki-icons/00aab8c74be01a5c.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "农夫产出的食物：+5%",
    "解锁法令：营养充足、扩大繁育计划",
    "解锁建筑：自动农业复合体"
   ],
   "groups": [
    [
     "tech_eco_simulation"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_tile_food_output",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "转基因作物",
   "en": "Transgenic Crops",
   "icon": "assets/wiki-icons/eb98f142ed30b65e.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "岗位产生的食物：+5%"
   ],
   "groups": [
    [
     "tech_gene_crops"
    ]
   ]
  },
  {
   "id": "tech_nano_vitality_crops",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "纳米活性作物",
   "en": "Nano-Vitality Crops",
   "icon": "assets/wiki-icons/997d116855f1e5c2.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "农夫产出的食物：+5%",
    "解锁建筑：行星耕作网格"
   ],
   "groups": [
    [
     "tech_gene_crops"
    ]
   ]
  },
  {
   "id": "tech_nutrient_replication",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "营养复制",
   "en": "Nutrient Replication",
   "icon": "assets/symbols/tech_nutrient_replication.svg",
   "cost": 12000,
   "weight": 35,
   "rare": true,
   "desc": [
    "农夫产出的食物：+5%"
   ],
   "groups": [
    [
     "tech_nano_vitality_crops"
    ]
   ]
  },
  {
   "id": "tech_planetary_defenses",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 0,
   "name": "行星防御",
   "en": "Planetary Defenses",
   "icon": "assets/wiki-icons/9832117b6cd81b33.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：要塞、坚骨驻地"
   ],
   "groups": []
  },
  {
   "id": "tech_ground_defense_planning",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 1,
   "name": "地面防御计划",
   "en": "Ground Defense Planning",
   "icon": "assets/wiki-icons/d77d022d4e77d9c1.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "防御部队伤害：+33%",
    "每100士兵岗位所贡献的海军容量：+1"
   ],
   "groups": [
    [
     "tech_planetary_defenses"
    ]
   ]
  },
  {
   "id": "tech_global_defense_grid",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 2,
   "name": "全球防御网络",
   "en": "Global Defense Grid",
   "icon": "assets/wiki-icons/964d912debedd6c8.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "防御部队生命值：+25%",
    "解锁建筑：堡垒、坚骨堡垒"
   ],
   "groups": [
    [
     "tech_ground_defense_planning"
    ]
   ]
  },
  {
   "id": "tech_colonization_1",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 0,
   "name": "新世界协议",
   "en": "New Worlds Protocol",
   "icon": "assets/wiki-icons/0ebc82ef20413b70.png",
   "cost": 0,
   "weight": 0,
   "factor": 1000,
   "start": true,
   "desc": [
    "解锁舰船类型：殖民船"
   ],
   "groups": [
    [
     "tech_space_exploration"
    ]
   ]
  },
  {
   "id": "tech_volcano",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "地壳深部工程",
   "en": "Deep Crust Engineering",
   "icon": "assets/wiki-icons/82a48202870568e0.png",
   "cost": 2500,
   "weight": 75,
   "factor": 2,
   "desc": [
    "研究选项：火山环境改造",
    "解锁清除地块障碍：活火山、火山口、猛烈熔岩瀑布、崎岖地形"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_volcanic_terraforming",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "火山环境改造",
   "en": "Volcanic Terraforming",
   "icon": "assets/symbols/tech_volcanic_terraforming.svg",
   "cost": 2500,
   "weight": 70,
   "rare": true,
   "desc": [
    "解锁特性：火山环境改造"
   ],
   "groups": [
    [
     "tech_volcano"
    ],
    [
     "tech_terrestrial_sculpting"
    ]
   ]
  },
  {
   "id": "tech_deep_sinkhole",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 1,
   "name": "地下殖民",
   "en": "Subterranean Colonization",
   "icon": "assets/wiki-icons/c635a5fde45ba015.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁清除地块障碍：深坑"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_massive_glacier",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 1,
   "name": "气候控制网络",
   "en": "Climate Control Network",
   "icon": "assets/wiki-icons/e52bcff841c74ab6.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁清除地块障碍：巨型冰川"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_noxious_swamp",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 1,
   "name": "异种水力掌控",
   "en": "Xeno-Hydraulic Mastery",
   "icon": "assets/wiki-icons/7b8126e1224b613e.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁清除地块障碍：剧毒沼泽"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_dense_jungle",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 1,
   "name": "选择性脱叶剂",
   "en": "Selective Defoliants",
   "icon": "assets/wiki-icons/117fb20be8dbb7e7.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁清除地块障碍：茂密丛林"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_quicksand_basin",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 1,
   "name": "土壤修复",
   "en": "Soil Remediation",
   "icon": "assets/wiki-icons/ca4745c33c170c90.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁清除地块障碍：流沙盆地"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_colonization_2",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "大气过滤",
   "en": "Atmospheric Filtering",
   "icon": "assets/wiki-icons/8a5fd3bae2b116a6.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "宜居性：+5%"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_colonization_3",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "恶劣环境适应",
   "en": "Hostile Environment Adaptation",
   "icon": "assets/wiki-icons/fb0d93d58c50b708.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "宜居性：+5%"
   ],
   "groups": [
    [
     "tech_colonization_2"
    ]
   ]
  },
  {
   "id": "tech_colonization_4",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 3,
   "name": "外星土壤肥化",
   "en": "Foreign Soil Enrichment",
   "icon": "assets/wiki-icons/e8962017ec5536e0.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "宜居性：+5%"
   ],
   "groups": [
    [
     "tech_colonization_3"
    ]
   ]
  },
  {
   "id": "tech_colonization_5",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 4,
   "name": "生态整合研究",
   "en": "Eco-Integration Studies",
   "icon": "assets/wiki-icons/e7d79b7f570910e1.png",
   "cost": 12000,
   "weight": 35,
   "desc": [
    "宜居性：+5%"
   ],
   "groups": [
    [
     "tech_colonization_4"
    ]
   ]
  },
  {
   "id": "tech_tomb_world_adaption",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 3,
   "name": "死寂星球适应",
   "en": "Tomb World Adaptation",
   "icon": "assets/symbols/tech_tomb_world_adaption.svg",
   "cost": 4000,
   "weight": 65,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "死寂星球宜居性：+20%"
   ],
   "groups": [
    [
     "tech_colonization_3"
    ]
   ]
  },
  {
   "id": "tech_mountain_range",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "地表重塑",
   "en": "Planetary Resurfacing",
   "icon": "assets/wiki-icons/9b2805dce46ddecd.png",
   "cost": 2500,
   "weight": 75,
   "factor": 2,
   "desc": [
    "解锁清除地块障碍：高耸山脉"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_toxic_kelp",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 1,
   "name": "海洋生态管理",
   "en": "Ocean Ecology Management",
   "icon": "assets/wiki-icons/9bf448eb455cb065.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁清除地块障碍：有毒海藻"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_dangerous_wildlife",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "清除危险野生动物",
   "en": "Dangerous Wildlife Removal",
   "icon": "assets/wiki-icons/13b90093d78d639c.png",
   "cost": 2500,
   "weight": 75,
   "factor": 2,
   "desc": [
    "解锁清除地块障碍：危险野生动物"
   ],
   "groups": [
    [
     "tech_colonization_1"
    ]
   ]
  },
  {
   "id": "tech_hive_node",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 0,
   "name": "突触建筑",
   "en": "Synaptic Structures",
   "icon": "assets/wiki-icons/75d9b99e420709ba.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：突触节点"
   ],
   "groups": []
  },
  {
   "id": "tech_hive_cluster",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "簇状突触",
   "en": "Clustered Synapses",
   "icon": "assets/wiki-icons/cde068f69b08e563.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁恒星基地建筑：突触中继器",
    "解锁法令：突触强化",
    "解锁建筑：突触群"
   ],
   "groups": [
    [
     "tech_hive_node"
    ]
   ]
  },
  {
   "id": "tech_hive_confluence",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "思想集簇",
   "en": "Confluence of Thought",
   "icon": "assets/wiki-icons/219116c8c203e053.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁建筑：思想集簇"
   ],
   "groups": [
    [
     "tech_hive_cluster"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_maulers",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "颚蚁",
   "en": "Maulers",
   "icon": "assets/wiki-icons/1dafbfe0880ab58f.png",
   "cost": 500,
   "weight": 0,
   "factor": 1000,
   "start": true,
   "desc": [
    "解锁舰船类型：成长体颚蚁"
   ],
   "groups": []
  },
  {
   "id": "tech_mauler_growth_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "改进颚蚁孵化",
   "en": "Improved Mauler Development",
   "icon": "assets/wiki-icons/d9c2ffe68f427cc6.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "舰队指挥上限：+20",
    "解锁舰船类型：成熟体颚蚁"
   ],
   "groups": [
    [
     "tech_maulers"
    ]
   ]
  },
  {
   "id": "tech_mauler_growth_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "先进颚蚁发育",
   "en": "Advanced Mauler Development",
   "icon": "assets/wiki-icons/7ef6ea949cd5e5d0.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁舰船类型：完全体颚蚁"
   ],
   "groups": [
    [
     "tech_mauler_growth_1"
    ]
   ]
  },
  {
   "id": "tech_mauler_build_speed",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "标准颚蚁孵化",
   "en": "Standardized Mauler Incubation",
   "icon": "assets/wiki-icons/3fbf0e433779f9ca.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "颚蚁建造花费：-5%",
    "颚蚁建造速度：+25%",
    "成长体颚蚁建造速度：+25%",
    "成熟体颚蚁建造速度：+25%",
    "完全体颚蚁建造速度：+25%",
    "成长体颚蚁子嗣建造速度：+25%",
    "成熟体颚蚁子嗣建造速度：+25%",
    "完全体颚蚁子嗣建造速度：+25%"
   ],
   "groups": [
    [
     "tech_maulers"
    ]
   ]
  },
  {
   "id": "tech_wilderness_node",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 0,
   "name": "存在之核",
   "en": "Centers of Being",
   "icon": "assets/wiki-icons/f8bd2f8e816cbd76.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：共栖密林、化身源地、化身洞窟"
   ],
   "groups": []
  },
  {
   "id": "tech_wilderness_cluster",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "簇状突触",
   "en": "Clustered Synapses",
   "icon": "assets/wiki-icons/e59deb8b9a60c47c.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁建筑：共栖山谷、化身密林"
   ],
   "groups": [
    [
     "tech_wilderness_node"
    ]
   ]
  },
  {
   "id": "tech_wilderness_confluence",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "思想集簇",
   "en": "Confluence of Thought",
   "icon": "assets/wiki-icons/e7e5a37bae000891.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁建筑：共栖群系、化身皮层"
   ],
   "groups": [
    [
     "tech_wilderness_cluster"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_holo_entertainment",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 0,
   "name": "全息影像娱乐",
   "en": "Holo-Entertainment",
   "icon": "assets/wiki-icons/416787b0e3a9de1b.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：全息影像剧场"
   ],
   "groups": []
  },
  {
   "id": "tech_hyper_entertainment_forum",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 1,
   "name": "极乐广场",
   "en": "Hyper-Entertainment Forum",
   "icon": "assets/wiki-icons/c7cde2685c12f5c6.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁建筑：极乐广场"
   ],
   "groups": [
    [
     "tech_holo_entertainment"
    ]
   ]
  },
  {
   "id": "tech_interplanetary_commerce",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 0,
   "name": "星际贸易",
   "en": "Interplanetary Commerce",
   "icon": "assets/wiki-icons/f49754aa3214c5c8.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：商业区"
   ],
   "groups": []
  },
  {
   "id": "tech_space_trading",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 1,
   "name": "外星贸易公司",
   "en": "Offworld Trade Companies",
   "icon": "assets/wiki-icons/2cc5f8d5b6781d60.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁恒星基地建筑：外星贸易公司",
    "解锁恒星基地模块：贸易中心"
   ],
   "groups": [
    [
     "tech_interplanetary_commerce"
    ]
   ]
  },
  {
   "id": "tech_interstellar_economics",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "星际经济学",
   "en": "Interstellar Economics",
   "icon": "assets/wiki-icons/8ea327411dff0003.png",
   "cost": 4000,
   "weight": 65,
   "factor": 2,
   "desc": [
    "解锁恒星基地建筑：外部后勤系统、超空间航道登记处、超巨型商场",
    "解锁建筑：超级商业复合区、全息影像工作室"
   ],
   "groups": [
    [
     "tech_space_trading"
    ]
   ]
  },
  {
   "id": "tech_planetary_government",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 0,
   "name": "统一政府",
   "en": "Unified Government",
   "icon": "assets/wiki-icons/9991578fdb0ff3ef.png",
   "cost": 500,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁法令：祭献",
    "祭献：团结一心",
    "祭献：其乐融融",
    "祭献：财源广进",
    "解锁建筑：行星首府、管理阵列、蜂巢核心、警署、国立学院、护卫哨所、行政办公楼、寺庙、上行链路节点、祭祀之殿、行星根束"
   ],
   "groups": []
  },
  {
   "id": "tech_planetary_unification",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 1,
   "name": "社会统一",
   "en": "Societal Unification",
   "icon": "assets/wiki-icons/beb809967657d1a1.png",
   "cost": 1000,
   "weight": 100,
   "factor": 4,
   "desc": [
    "每月凝聚力：+2.5%",
    "研究完成时获得少量凝聚力。",
    "解锁特性：额外法令（运动）"
   ],
   "groups": [
    [
     "tech_planetary_government"
    ]
   ]
  },
  {
   "id": "tech_colonial_centralization",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "殖民集中",
   "en": "Colonial Centralization",
   "icon": "assets/wiki-icons/95be8af95e644bd8.png",
   "cost": 2500,
   "weight": 75,
   "factor": 4,
   "desc": [
    "行政官上限：+1",
    "指挥官上限：+1",
    "科学官上限：+1",
    "解锁建筑：行星都城、行星处理器、蜂巢枢纽、审判厅、指引中心、行星根簇"
   ],
   "groups": [
    [
     "tech_planetary_unification"
    ]
   ]
  },
  {
   "id": "tech_planetary_infrastructure_1",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "瓷金基础设施",
   "en": "Ceramo-Metal Infrastructure",
   "icon": "assets/wiki-icons/76580f6574ec0b6e.png",
   "cost": 3000,
   "weight": 70,
   "factor": 4,
   "desc": [
    "基础设施花费：-10%",
    "基础设施建造速度：+15%",
    "殖民地发展速度：+25%",
    "居住站最大区划数：+1"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ],
    [
     "tech_ship_armor_2"
    ]
   ]
  },
  {
   "id": "tech_planetary_infrastructure_2",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 4,
   "name": "耐钢基础设施",
   "en": "Durasteel Infrastructure",
   "icon": "assets/wiki-icons/7a1d85167deca125.png",
   "cost": 12000,
   "weight": 35,
   "factor": 4,
   "desc": [
    "基础设施花费：-10%",
    "基础设施建造速度：+15%",
    "殖民地发展速度：+25%",
    "居住站最大区划数：+1"
   ],
   "groups": [
    [
     "tech_planetary_infrastructure_1"
    ],
    [
     "tech_galactic_administration"
    ],
    [
     "tech_ship_armor_4"
    ]
   ]
  },
  {
   "id": "tech_autonomous_agents",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "自主代理",
   "en": "Autonomous Agents",
   "icon": "assets/wiki-icons/524a914fdffbebc5.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "每月影响力：+1",
    "特使容量：+1"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_embodied_dynamism",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "具现物力论",
   "en": "Embodied Dynamism",
   "icon": "assets/wiki-icons/e80162f0c54dd8fe.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "行政官上限：+1",
    "指挥官上限：+1",
    "科学官上限：+1",
    "每类别的可招募外来领袖：+1",
    "特使容量：+1"
   ],
   "groups": [
    [
     "tech_autonomous_agents"
    ]
   ]
  },
  {
   "id": "tech_federation_code",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 1,
   "name": "联邦程序",
   "en": "Federation Code",
   "icon": "assets/wiki-icons/140278bdd86faceb.png",
   "cost": 1250,
   "weight": 85,
   "factor": 2,
   "desc": [
    "外交协议影响力维护费：-25%",
    "解锁外交选项：建立联邦"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_xeno_diplomacy",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "异种外交",
   "en": "Xeno Diplomacy",
   "icon": "assets/wiki-icons/8d3ea1d345135b70.png",
   "cost": 2500,
   "weight": 85,
   "factor": 2,
   "desc": [
    "外交权重：+10%",
    "解锁建筑：大使馆大楼、企业大使馆、假情报中心"
   ],
   "groups": [
    [
     "tech_federation_code"
    ]
   ]
  },
  {
   "id": "tech_xeno_relations",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "异星关系学",
   "en": "Xeno Relations",
   "icon": "assets/wiki-icons/39639029bcd227c2.png",
   "cost": 5000,
   "weight": 65,
   "factor": 2,
   "desc": [
    "外交权重：+10%",
    "解锁建筑：宏伟大使馆大楼",
    "解锁恒星基地建筑：使馆综合体、轨道大使馆复合体"
   ],
   "groups": [
    [
     "tech_xeno_diplomacy"
    ],
    [
     "tech_galactic_administration"
    ]
   ]
  },
  {
   "id": "tech_living_state",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "活体国度",
   "en": "The Living State",
   "icon": "assets/wiki-icons/ca0e36e92a0b38eb.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "派系资源产出：+5%",
    "解锁恒星基地建筑：深空黑点"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_node_culling_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "初步节点剔除",
   "en": "Rudimentary Node Culling",
   "icon": "assets/wiki-icons/260396a8d5e47ddc.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁议程：节点剔除"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_node_culling_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "基本节点剔除",
   "en": "Basic Node Culling",
   "icon": "assets/wiki-icons/969f4f37b184d27c.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "恢复节点额外能力：+2",
    "内阁官员经验增长：+25%"
   ],
   "groups": [
    [
     "tech_node_culling_1"
    ]
   ]
  },
  {
   "id": "tech_node_culling_3",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 4,
   "name": "先进节点剔除",
   "en": "Advanced Node Culling",
   "icon": "assets/symbols/tech_node_culling_3.svg",
   "cost": 12000,
   "weight": 35,
   "rare": true,
   "desc": [
    "恢复节点额外能力：+2",
    "有效内阁官员技能：+1"
   ],
   "groups": [
    [
     "tech_node_culling_2"
    ]
   ]
  },
  {
   "id": "tech_node_reformatting_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "初步节点格式化",
   "en": "Rudimentary Node Reformatting",
   "icon": "assets/wiki-icons/922ee96652dda29e.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁议程：节点重格式化"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_node_reformatting_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "基本节点格式化",
   "en": "Basic Node Reformatting",
   "icon": "assets/wiki-icons/9acde9cc809bc091.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "恢复节点额外能力：+2",
    "内阁官员经验增长：+25%"
   ],
   "groups": [
    [
     "tech_node_reformatting_1"
    ]
   ]
  },
  {
   "id": "tech_node_reformatting_3",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 4,
   "name": "先进节点格式化",
   "en": "Advanced Node Reformatting",
   "icon": "assets/symbols/tech_node_reformatting_3.svg",
   "cost": 12000,
   "weight": 35,
   "rare": true,
   "desc": [
    "恢复节点额外能力：+2",
    "有效内阁官员技能：+1"
   ],
   "groups": [
    [
     "tech_node_reformatting_2"
    ]
   ]
  },
  {
   "id": "tech_global_production_strategy",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "全球生产策略",
   "en": "Global Production Strategy",
   "icon": "assets/wiki-icons/2acdebe1c7993cf7.png",
   "cost": 4000,
   "weight": 65,
   "factor": 1.5,
   "desc": [
    "解锁建筑：生产部、资源处理中心、统一生产力调度设施、服务工坊、船员调配中心",
    "解锁法令：工业补贴、冶金补贴"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ],
    [
     "tech_alloys_1"
    ]
   ]
  },
  {
   "id": "tech_galactic_markets",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 4,
   "name": "泛星系贸易市场",
   "en": "Galactic Markets",
   "icon": "assets/symbols/tech_galactic_markets.svg",
   "cost": 8000,
   "weight": 45,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁建筑：星际交易所",
    "解锁恒星基地建筑：证券交易所、轨道证券交易所"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ],
    [
     "tech_interstellar_economics"
    ]
   ]
  },
  {
   "id": "tech_autocurating_vault",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "自动综合处理算法",
   "en": "Automated Curation Algorithms",
   "icon": "assets/wiki-icons/4063ce478b8ec7d0.png",
   "cost": 5000,
   "weight": 65,
   "desc": [
    "解锁建筑：自新博物馆、收藏宝库、阿尔法枢纽、创造性展览舱、星际航旅大厅"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ],
    [
     "tech_administrative_ai"
    ]
   ]
  },
  {
   "id": "tech_galactic_administration",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "星系管理",
   "en": "Galactic Administration",
   "icon": "assets/wiki-icons/384cef51f16af076.png",
   "cost": 6000,
   "weight": 50,
   "factor": 4,
   "desc": [
    "国民理念槽位：+1",
    "常规帝国：开放第 5 个内阁席位",
    "解锁建筑：复合型恒星系首府、主控枢纽、行星根枢"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_collective_self",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "集体自我",
   "en": "The Collective Self",
   "icon": "assets/wiki-icons/d6aca19909313c11.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "行政官上限：+1",
    "指挥官上限：+1",
    "科学官上限：+1",
    "每类别的可招募外来领袖：+1",
    "特使容量：+1"
   ],
   "groups": [
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_adaptive_bureaucracy",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 1,
   "name": "灵活机构",
   "en": "Adaptive Bureaucracy",
   "icon": "assets/wiki-icons/1b973a1290609fcc.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "法令经费：+20"
   ],
   "groups": [
    [
     "tech_planetary_unification"
    ]
   ]
  },
  {
   "id": "tech_colonial_bureaucracy",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "殖民官僚制",
   "en": "Colonial Bureaucracy",
   "icon": "assets/wiki-icons/2c8d41531d9a6546.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "法令经费：+20",
    "基础情报等级：+10",
    "解锁建筑：行政园区、网络枢纽"
   ],
   "groups": [
    [
     "tech_adaptive_bureaucracy"
    ]
   ]
  },
  {
   "id": "tech_encryption_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "量子防火墙",
   "en": "Quantum Firewalls",
   "icon": "assets/wiki-icons/1cbccd3d92db392d.png",
   "cost": 1250,
   "weight": 90,
   "desc": [
    "加密：+2"
   ],
   "groups": [
    [
     "tech_colonial_bureaucracy"
    ]
   ]
  },
  {
   "id": "tech_encryption_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "同时崩塌存储",
   "en": "Simultaneous-Collapse Storage",
   "icon": "assets/wiki-icons/2cfc8e16ca34edd3.png",
   "cost": 2500,
   "weight": 70,
   "desc": [
    "加密：+2"
   ],
   "groups": [
    [
     "tech_encryption_1"
    ]
   ]
  },
  {
   "id": "tech_encryption_3",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "负时间密钥",
   "en": "Negative-Time Keys",
   "icon": "assets/wiki-icons/d39b0aeb232d48b4.png",
   "cost": 10000,
   "weight": 50,
   "desc": [
    "加密：+2"
   ],
   "groups": [
    [
     "tech_encryption_2"
    ]
   ]
  },
  {
   "id": "tech_decryption_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "量子骇客",
   "en": "Quantum Hacking",
   "icon": "assets/wiki-icons/d6aba0f2302ca3ff.png",
   "cost": 1250,
   "weight": 90,
   "desc": [
    "破译：+2",
    "解锁法令：谍报局、观测本能、隐秘分析算法"
   ],
   "groups": [
    [
     "tech_colonial_bureaucracy"
    ]
   ]
  },
  {
   "id": "tech_decryption_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "模拟社会工程",
   "en": "Simulated Social Engineering",
   "icon": "assets/wiki-icons/235059be815e61db.png",
   "cost": 2500,
   "weight": 70,
   "desc": [
    "破译：+2"
   ],
   "groups": [
    [
     "tech_decryption_1"
    ]
   ]
  },
  {
   "id": "tech_decryption_3",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 4,
   "name": "准维映射",
   "en": "Quasi-Dimensional Reflection",
   "icon": "assets/wiki-icons/c84823478f049304.png",
   "cost": 10000,
   "weight": 50,
   "desc": [
    "破译：+2"
   ],
   "groups": [
    [
     "tech_decryption_2"
    ]
   ]
  },
  {
   "id": "tech_galactic_bureaucracy",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "星河官僚制",
   "en": "Galactic Bureaucracy",
   "icon": "assets/wiki-icons/6817fdd4a0ae8f30.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "法令经费：+20",
    "基础情报等级：+10",
    "解锁法令：网道主导",
    "解锁建筑：复合型行政区、系统汇流中心"
   ],
   "groups": [
    [
     "tech_colonial_bureaucracy"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_core_system_cap",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 5,
   "name": "行政效率",
   "en": "Administrative Efficiency",
   "icon": "assets/wiki-icons/341ace818fddbe36.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "每月凝聚力：+5%"
   ],
   "groups": [
    [
     "tech_galactic_bureaucracy"
    ]
   ]
  },
  {
   "id": "tech_effective_bureaucracy",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "高效吏治",
   "en": "Effective Bureaucracy",
   "icon": "assets/wiki-icons/1dd92fc7182d105f.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "法令经费：+20",
    "解锁恒星基地建筑：行政协调中心、在轨归档系统"
   ],
   "groups": [
    [
     "tech_adaptive_bureaucracy"
    ]
   ]
  },
  {
   "id": "tech_cultural_heritage",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 1,
   "name": "社会文化历史",
   "en": "Sociocultural History",
   "icon": "assets/wiki-icons/89dc5096ff861bd5.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "解锁建筑：先驱者纪念碑、长眠庇护所、模拟站点、企业文化馆、感知站点"
   ],
   "groups": [
    [
     "tech_planetary_unification"
    ]
   ]
  },
  {
   "id": "tech_heritage_site",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "传承遗迹",
   "en": "Heritage Sites",
   "icon": "assets/wiki-icons/f784216c2be8b8e4.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁建筑：传承遗迹、静谧之柱、模拟中心、商业管理枢纽、感知中心"
   ],
   "groups": [
    [
     "tech_cultural_heritage"
    ]
   ]
  },
  {
   "id": "tech_hypercomms_forum",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "本地超通讯",
   "en": "Local Hypercommunication",
   "icon": "assets/wiki-icons/5fb905616931a1d3.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁建筑：超光速通讯论坛、星海纪念堂、模拟复合体、协同论坛、感知复合体"
   ],
   "groups": [
    [
     "tech_heritage_site"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_capital_productivity_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "改进生产",
   "en": "Improved Production",
   "icon": "assets/wiki-icons/10cbd9559567e499.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "首府建筑的岗位效率：+5%"
   ],
   "groups": [
    [
     "tech_planetary_unification"
    ]
   ]
  },
  {
   "id": "tech_capital_productivity_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "规模效应",
   "en": "Efficiencies of Scale",
   "icon": "assets/wiki-icons/b8091efc391813a4.png",
   "cost": 6000,
   "weight": 70,
   "desc": [
    "改良首府建筑的岗位效率：+10%"
   ],
   "groups": [
    [
     "tech_capital_productivity_1"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_capital_productivity_3",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 4,
   "name": "最大化产能",
   "en": "Maximized Productivity",
   "icon": "assets/wiki-icons/d8d7363fdbc48ac1.png",
   "cost": 12000,
   "weight": 70,
   "desc": [
    "主首府建筑的岗位效率：+15%"
   ],
   "groups": [
    [
     "tech_capital_productivity_2"
    ],
    [
     "tech_galactic_administration"
    ]
   ]
  },
  {
   "id": "tech_holographic_rituals",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "全息仪式",
   "en": "Holographic Rituals",
   "icon": "assets/wiki-icons/57a1eeec4d36ad23.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁建筑：全息神殿、恐怖全息寺庙"
   ],
   "groups": [
    [
     "tech_planetary_government"
    ]
   ]
  },
  {
   "id": "tech_consecration_fields",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "授圣力场",
   "en": "Consecration Fields",
   "icon": "assets/wiki-icons/9cee19f2d83f19ca.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁建筑：神圣中枢、大祭祀之殿"
   ],
   "groups": [
    [
     "tech_holographic_rituals"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_transcendent_faith",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 4,
   "name": "超意识信仰",
   "en": "Metacognitive Faith",
   "icon": "assets/wiki-icons/bf31ee26182a7306.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁建筑：信念堡垒、星际航旅大厅"
   ],
   "groups": [
    [
     "tech_consecration_fields"
    ],
    [
     "tech_galactic_administration"
    ]
   ]
  },
  {
   "id": "tech_critter_feeder",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 0,
   "name": "硕果花园",
   "en": "Fruit Gardens",
   "icon": "assets/wiki-icons/b76cf543f60d5e06.png",
   "cost": 0,
   "weight": 0,
   "factor": 1000,
   "start": true,
   "desc": [
    "解锁恒星基地建筑：轨道花园、星种花园"
   ],
   "groups": []
  },
  {
   "id": "tech_galactic_halls",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "星海殿堂",
   "en": "Galactic Halls",
   "icon": "assets/galactic_halls.svg",
   "cost": 2000,
   "weight": 85,
   "added": true,
   "desc": [
    "解锁巨型结构：星海殿堂，可迁移并通过意识形态场域影响周边殖民地。",
    "游牧帝国使用同名方舟舰模块。「自我之道」国民理念也能降低该模块的建造费用。"
   ],
   "groups": []
  },
  {
   "id": "tech_ideology_projection_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "意识形态投射",
   "en": "Ideological Projection",
   "icon": "assets/ideology_projection_1.svg",
   "cost": 4000,
   "weight": 65,
   "added": true,
   "desc": [
    "星海殿堂模块槽位：+1",
    "星海殿堂意识形态场域：+25%",
    "星海殿堂殖民地增强效果：+25%",
    "星海殿堂迁移花费：−25%",
    "解锁恒星基地建筑：意识形态信标"
   ],
   "groups": [
    [
     "tech_galactic_halls"
    ]
   ]
  },
  {
   "id": "tech_ideology_projection_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 4,
   "name": "意识形态增幅",
   "en": "Ideological Amplification",
   "icon": "assets/ideology_projection_2.svg",
   "cost": 8000,
   "weight": 45,
   "added": true,
   "desc": [
    "星海殿堂模块槽位：+1",
    "星海殿堂意识形态场域：+25%",
    "星海殿堂殖民地增强效果：+25%",
    "星海殿堂迁移花费：−25%"
   ],
   "groups": [
    [
     "tech_ideology_projection_1"
    ]
   ]
  },
  {
   "id": "tech_terrestrial_sculpting",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "地表塑造",
   "en": "Terrestrial Sculpting",
   "icon": "assets/wiki-icons/518f3220feec1462.png",
   "cost": 3000,
   "weight": 70,
   "factor": 1.5,
   "desc": [
    "解锁特性：环境改造",
    "解锁法令：环境改造气体"
   ],
   "groups": [
    [
     "tech_colonization_1",
     "tech_planetary_engineering"
    ]
   ]
  },
  {
   "id": "tech_ecological_adaptation",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 3,
   "name": "生态适应",
   "en": "Ecological Adaptation",
   "icon": "assets/wiki-icons/dd28b972bb35eb89.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁特性：生态适应"
   ],
   "groups": [
    [
     "tech_terrestrial_sculpting"
    ]
   ]
  },
  {
   "id": "tech_climate_restoration",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 4,
   "name": "气候复苏",
   "en": "Climate Restoration",
   "icon": "assets/wiki-icons/e0fab9f74874002b.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁特性：气候复苏"
   ],
   "groups": [
    [
     "tech_terrestrial_sculpting"
    ]
   ]
  },
  {
   "id": "tech_fe_administration_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "分型行政流程",
   "en": "Fractal Administration Processes",
   "icon": "assets/symbols/tech_fe_administration_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：全晓管理机构、假突触簇集、分型协调点、天国圣所"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_administration_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "量子行政流程",
   "en": "Quantic Administration Processes",
   "icon": "assets/symbols/tech_fe_administration_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：全知管理机构、假突触轴突、量子协调点、天国圣堂"
   ],
   "groups": [
    [
     "tech_fe_administration_1"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_evasion_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "矢量锁定大炮",
   "en": "Vector Lock Cannon",
   "icon": "assets/wiki-icons/f6cd0a18fdde8129.png",
   "cost": 1000,
   "weight": 100,
   "start": true,
   "desc": [
    "解锁部件：矢量锁定大炮"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_evasion_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "酶解撒网器",
   "en": "Enzymatic Webcaster",
   "icon": "assets/wiki-icons/6fd143e1a21843fd.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁部件：酶解撒网器"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_evasion_1"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_evasion_3",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "寻觅碎片阵列",
   "en": "Seeker Shard Array",
   "icon": "assets/wiki-icons/3e62c84f851323ff.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：寻觅碎片阵列"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_evasion_2"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_evasion_4",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "捕捉加速器",
   "en": "Pinion Accelerator",
   "icon": "assets/wiki-icons/152f06bdefe6101f.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：捕捉加速器"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_evasion_3"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_evasion_5",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "猎物追踪器",
   "en": "Prey Tracker",
   "icon": "assets/wiki-icons/80819fc55bbdcef4.png",
   "cost": 16000,
   "weight": 30,
   "desc": [
    "解锁部件：猎物追踪器"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_evasion_4"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_evasion_6",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "高精矛枪",
   "en": "Precision Lancer",
   "icon": "assets/symbols/tech_weaver_bio_anti_evasion_6.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "desc": [
    "解锁部件：高精矛枪"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_evasion_5"
    ]
   ]
  },
  {
   "id": "tech_unity_of_purpose",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "齐心协力",
   "en": "Unity of Purpose",
   "icon": "assets/wiki-icons/9972fd37d2a1a220.png",
   "cost": 3000,
   "weight": 70,
   "factor": 1.5,
   "desc": [
    "反常度：-15%",
    "舒适度：+5%",
    "解锁法令：网道娱乐"
   ],
   "groups": []
  },
  {
   "id": "tech_resource_processing_algorithms",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "资源处理算法",
   "en": "Resource Processing Algorithms",
   "icon": "assets/wiki-icons/5379f20764c61307.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "岗位产出的资源：+2.5%",
    "解锁恒星基地建筑：维护中枢、在轨维护投放系统"
   ],
   "groups": [
    [
     "tech_unity_of_purpose"
    ]
   ]
  },
  {
   "id": "tech_collective_production_methods",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "集体生产方法",
   "en": "Collective Production Methods",
   "icon": "assets/wiki-icons/784fb4931f3c10c7.png",
   "cost": 6000,
   "weight": 65,
   "desc": [
    "岗位产出的资源：+2.5%"
   ],
   "groups": [
    [
     "tech_unity_of_purpose"
    ]
   ]
  },
  {
   "id": "tech_hydroponics",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 0,
   "name": "水培农业",
   "en": "Hydroponics Farming",
   "icon": "assets/wiki-icons/ac87b93e44a22de9.png",
   "cost": 0,
   "weight": 0,
   "factor": 2,
   "start": true,
   "desc": [
    "解锁恒星基地建筑：扩建栽培甲板、水培舱",
    "解锁建筑：水培农场",
    "解锁恒星基地模块：水培舱"
   ],
   "groups": []
  },
  {
   "id": "tech_psionic_theory",
   "domain": "society",
   "area": "society",
   "category": "灵能学",
   "tier": 3,
   "name": "灵能理论",
   "en": "Psionic Theory",
   "icon": "assets/symbols/tech_psionic_theory.svg",
   "cost": 4000,
   "weight": 65,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "人口产生的帝国规模：-5%",
    "陆军所受士气伤害：-10%",
    "解锁建筑：虚境观测站"
   ],
   "groups": []
  },
  {
   "id": "tech_telepathy",
   "domain": "society",
   "area": "society",
   "category": "灵能学",
   "tier": 3,
   "name": "心灵感应",
   "en": "Telepathy",
   "icon": "assets/symbols/tech_telepathy.svg",
   "cost": 6000,
   "weight": 50,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁陆军：灵能部队"
   ],
   "groups": [
    [
     "tech_psionic_theory"
    ]
   ]
  },
  {
   "id": "tech_thought_enforcement",
   "domain": "society",
   "area": "society",
   "category": "灵能学",
   "tier": 4,
   "name": "思想钢印",
   "en": "Thought Enforcement",
   "icon": "assets/symbols/tech_thought_enforcement.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁法令：思想钢印、思想预判"
   ],
   "groups": [
    [
     "tech_telepathy"
    ]
   ]
  },
  {
   "id": "tech_precognition_interface",
   "domain": "society",
   "area": "society",
   "category": "灵能学",
   "tier": 4,
   "name": "预知接口",
   "en": "Precognition Interface",
   "icon": "assets/symbols/tech_precognition_interface.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：预知接口",
    "生物舰船部件：预知战斗直觉"
   ],
   "groups": [
    [
     "tech_telepathy"
    ]
   ]
  },
  {
   "id": "tech_centralized_command",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 3,
   "name": "集中指挥",
   "en": "Centralized Command",
   "icon": "assets/wiki-icons/4077479a9ed8b6b1.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "最大占领军：+2",
    "解锁建筑：军事学院"
   ],
   "groups": []
  },
  {
   "id": "tech_combat_training",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 3,
   "name": "战斗训练",
   "en": "Combat Training",
   "icon": "assets/wiki-icons/9129b8996d7e7f96.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "进攻部队伤害：+15%",
    "进攻部队士气：+15%"
   ],
   "groups": [
    [
     "tech_centralized_command"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_army_damage",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "主动适应",
   "en": "Aggressive Conditioning",
   "icon": "assets/wiki-icons/73de6c31abccc64b.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "陆军伤害：+10%"
   ],
   "groups": [
    [
     "tech_combat_training"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_army_health",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "神经抑制器",
   "en": "Nerve Dampeners",
   "icon": "assets/wiki-icons/d5378d3239420e94.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "陆军生命值：+10%"
   ],
   "groups": [
    [
     "tech_combat_training"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_evasion_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "能量增幅器",
   "en": "Energy Burster",
   "icon": "assets/wiki-icons/8a35125a8d0c2023.png",
   "cost": 1000,
   "weight": 100,
   "start": true,
   "desc": [
    "解锁部件：能量增幅器"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_evasion_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "缠绕荚舱发射器",
   "en": "Tangler Pod Launcher",
   "icon": "assets/wiki-icons/685bf10b601978ea.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁部件：缠绕荚舱发射器"
   ],
   "groups": [
    [
     "tech_weaver_bio_evasion_1"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_evasion_3",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "敏捷尖峰阵列",
   "en": "Agile Spike Array",
   "icon": "assets/wiki-icons/015af727b394f00f.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：敏捷尖峰阵列"
   ],
   "groups": [
    [
     "tech_weaver_bio_evasion_2"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_evasion_4",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "电喷雾器",
   "en": "Electro Sprayer",
   "icon": "assets/wiki-icons/306e2a88933f8685.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：电喷雾器"
   ],
   "groups": [
    [
     "tech_weaver_bio_evasion_3"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_evasion_5",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "闪避飞镖",
   "en": "Evasion Darts",
   "icon": "assets/wiki-icons/dfdf6893b1ea6983.png",
   "cost": 16000,
   "weight": 30,
   "desc": [
    "解锁部件：闪避飞镖"
   ],
   "groups": [
    [
     "tech_weaver_bio_evasion_4"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_evasion_6",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "自适应卷须",
   "en": "Adaptive Tendrils",
   "icon": "assets/symbols/tech_weaver_bio_evasion_6.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "desc": [
    "解锁部件：自适应卷须"
   ],
   "groups": [
    [
     "tech_weaver_bio_evasion_5"
    ]
   ]
  },
  {
   "id": "tech_doctrine_fleet_size_1",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 1,
   "name": "学说：太空战斗",
   "en": "Doctrine: Space Combat",
   "icon": "assets/wiki-icons/1e8e7de6ec82e3f5.png",
   "cost": 1000,
   "weight": 100,
   "factor": 3,
   "desc": [
    "舰队指挥上限：+20",
    "解锁法令：舰队霸权"
   ],
   "groups": []
  },
  {
   "id": "tech_doctrine_fleet_size_2",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 2,
   "name": "学说：灵巧编队",
   "en": "Doctrine: Reactive Formations",
   "icon": "assets/wiki-icons/208e0556e86ca99c.png",
   "cost": 3000,
   "weight": 70,
   "factor": 3,
   "desc": [
    "舰队指挥上限：+40"
   ],
   "groups": [
    [
     "tech_doctrine_fleet_size_1"
    ]
   ]
  },
  {
   "id": "tech_doctrine_fleet_size_3",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 3,
   "name": "学说：星际战争",
   "en": "Doctrine: Interstellar Warfare",
   "icon": "assets/wiki-icons/80b0cb30c5ced698.png",
   "cost": 5000,
   "weight": 60,
   "factor": 3,
   "desc": [
    "舰队指挥上限：+60"
   ],
   "groups": [
    [
     "tech_doctrine_fleet_size_2"
    ]
   ]
  },
  {
   "id": "tech_doctrine_fleet_size_4",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 4,
   "name": "学说：机动舰队模板",
   "en": "Doctrine: Fluid Fleet Templates",
   "icon": "assets/wiki-icons/d6dfbcba8dbe6b89.png",
   "cost": 8000,
   "weight": 45,
   "factor": 3,
   "desc": [
    "舰队指挥上限：+80"
   ],
   "groups": [
    [
     "tech_doctrine_fleet_size_3"
    ]
   ]
  },
  {
   "id": "tech_doctrine_fleet_size_5",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "学说：舰队阵型",
   "en": "Doctrine: Armada Battle Formation",
   "icon": "assets/wiki-icons/b4ce2ddea56de8a1.png",
   "cost": 24000,
   "weight": 20,
   "factor": 3,
   "desc": [
    "舰队指挥上限：+100"
   ],
   "groups": [
    [
     "tech_doctrine_fleet_size_4"
    ]
   ]
  },
  {
   "id": "tech_repeatable_command_limit",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "司令幕僚",
   "en": "Admiralty Support Staff",
   "icon": "assets/wiki-icons/f0e90c4bf2dfd2dc.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": 5,
   "desc": [
    "舰队指挥上限：+20"
   ],
   "groups": [
    [
     "tech_doctrine_fleet_size_5"
    ]
   ]
  },
  {
   "id": "tech_galactic_archivism",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "星系归档",
   "en": "Galactic Archivism",
   "icon": "assets/wiki-icons/7ddf263ecac4c31b.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁巨型结构：博物天枢",
    "解锁恒星基地模块：博物天枢"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_entertainment_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "虚拟极乐广场",
   "en": "Virtual Bliss Plaza",
   "icon": "assets/symbols/tech_fe_entertainment_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：虚拟极乐广场"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_entertainment_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "无尽极乐枢纽",
   "en": "Omni-Bliss Nexus",
   "icon": "assets/symbols/tech_fe_entertainment_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：无尽极乐枢纽"
   ],
   "groups": [
    [
     "tech_fe_entertainment_1"
    ]
   ]
  },
  {
   "id": "tech_doctrine_navy_size_1",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 1,
   "name": "学说：舰队支援",
   "en": "Doctrine: Fleet Support",
   "icon": "assets/wiki-icons/54add619a4b017e3.png",
   "cost": 1250,
   "weight": 95,
   "factor": 3,
   "desc": [
    "海军容量：+25",
    "解锁特化：船舶工兵营"
   ],
   "groups": []
  },
  {
   "id": "tech_doctrine_navy_size_2",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 2,
   "name": "学说：支援船队",
   "en": "Doctrine: Support Vessels",
   "icon": "assets/wiki-icons/d2408baa1a7a0f02.png",
   "cost": 2500,
   "weight": 75,
   "factor": 10,
   "desc": [
    "海军容量：+50"
   ],
   "groups": [
    [
     "tech_doctrine_navy_size_1"
    ]
   ]
  },
  {
   "id": "tech_doctrine_navy_size_3",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 3,
   "name": "学说：星际后勤",
   "en": "Doctrine: Interstellar Logistics",
   "icon": "assets/wiki-icons/4fd6e1ae37f880c5.png",
   "cost": 4000,
   "weight": 65,
   "factor": 3,
   "desc": [
    "海军容量：+75"
   ],
   "groups": [
    [
     "tech_doctrine_navy_size_2"
    ]
   ]
  },
  {
   "id": "tech_doctrine_navy_size_4",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 4,
   "name": "学说：舰队联络",
   "en": "Doctrine: Fleet Liaisons",
   "icon": "assets/wiki-icons/fa9cc0e53c1d2170.png",
   "cost": 12000,
   "weight": 35,
   "factor": 3,
   "desc": [
    "海军容量：+100"
   ],
   "groups": [
    [
     "tech_doctrine_navy_size_3"
    ]
   ]
  },
  {
   "id": "tech_repeatable_naval_cap",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "舰队管理规程",
   "en": "Fleet Management Procedures",
   "icon": "assets/wiki-icons/2254ddfb895379f7.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": 5,
   "desc": [
    "海军容量：+20"
   ],
   "groups": [
    [
     "tech_doctrine_navy_size_4"
    ]
   ]
  },
  {
   "id": "tech_archaeostudies",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 2,
   "name": "远古学",
   "en": "Archaeostudies",
   "icon": "assets/symbols/tech_archaeostudies.svg",
   "cost": 2000,
   "weight": 70,
   "rare": true,
   "desc": [
    "解锁建筑：远古学院"
   ],
   "groups": []
  },
  {
   "id": "tech_archaeo_refinery",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古精炼厂",
   "en": "Ancient Refinery",
   "icon": "assets/symbols/tech_archaeo_refinery.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁建筑：远古精炼厂"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_titan_beam",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "远古湮灭眩光",
   "en": "Ancient Ruination Glare",
   "icon": "assets/symbols/tech_archaeo_titan_beam.svg",
   "cost": 10000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：远古湮灭眩光"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_mass_drivers",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古巨炮组",
   "en": "Ancient Macro Batteries",
   "icon": "assets/symbols/tech_archaeo_mass_drivers.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：小型远古骨片巨炮组、中型远古骨片巨炮组、大型远古骨片巨炮组、小型远古巨炮组、中型远古巨炮组、大型远古巨炮组、远古骨片巨炮组",
    "解锁恒星基地模块：远古巨炮组"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_lasers",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古穴蚀坍缩器",
   "en": "Ancient Cavitation Collapser",
   "icon": "assets/symbols/tech_archaeo_lasers.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：小型远古穴蚀坍缩器、中型远古穴蚀坍缩器、大型远古穴蚀坍缩器、远古坍缩光线",
    "解锁恒星基地模块：远古穴蚀炮阵"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_point_defence",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古防御投网机",
   "en": "Ancient Defensive Web Slinger",
   "icon": "assets/symbols/tech_archaeo_point_defence.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：远古投网器、远古防御投网机",
    "解锁恒星基地模块：远古防御投网机"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_missiles",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古纳米导弹云发射器",
   "en": "Ancient Nano-Missile Cloud Launcher",
   "icon": "assets/symbols/tech_archaeo_missiles.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：远古纳米导弹云发射器、远古纳米爪云发射器",
    "解锁恒星基地模块：远古纳米导弹云发射器"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeoarmor",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古脉冲装甲",
   "en": "Ancient Pulse Armor",
   "icon": "assets/symbols/tech_archaeoarmor.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：小型脉冲甲壳、中型脉冲甲壳、大型脉冲甲壳、小型远古脉冲装甲、中型远古脉冲装甲、大型远古脉冲装甲、远古充能甲壳",
    "解锁恒星基地建筑：远古脉冲装甲"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_rampart",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古壁垒",
   "en": "Ancient Rampart",
   "icon": "assets/symbols/tech_archaeo_rampart.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁恒星基地模块：远古壁垒"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_overcharger",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古护盾超频器",
   "en": "Ancient Shield Overcharger",
   "icon": "assets/symbols/tech_archaeo_overcharger.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：远古护盾超频器"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_detection_scrambler",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "远古索敌扰频器",
   "en": "Ancient Target Scrambler",
   "icon": "assets/symbols/tech_archaeo_detection_scrambler.svg",
   "cost": 10000,
   "weight": 20,
   "rare": true,
   "desc": [
    "解锁部件：远古索敌扰频器"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_mass_accelerator",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古饱和剂发射炮",
   "en": "Ancient Saturator Artillery",
   "icon": "assets/symbols/tech_archaeo_mass_accelerator.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：远古碎盾炮、远古饱和剂发射炮",
    "解锁恒星基地模块：远古饱和剂发射炮"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeo_strike_crafts",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古钻孔机无人机",
   "en": "Ancient Driller Drones",
   "icon": "assets/symbols/tech_archaeo_strike_crafts.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：远古钻孔机无人机、远古钻孔兽",
    "解锁恒星基地模块：远古钻孔机无人机机库"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_archaeoshield",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 3,
   "name": "远古延留力场",
   "en": "Ancient Suspension Field",
   "icon": "assets/symbols/tech_archaeoshield.svg",
   "cost": 6000,
   "weight": 35,
   "rare": true,
   "desc": [
    "解锁部件：小型延留力场组织、中型延留力场组织、大型延留力场组织、小型远古延留力场、中型远古延留力场、大型远古延留力场、远古延留上皮",
    "解锁恒星基地建筑：远古延留力场"
   ],
   "groups": [
    [
     "tech_archaeostudies"
    ]
   ]
  },
  {
   "id": "tech_xeno_tourism_agency",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "外星拓展中介",
   "en": "Xeno Outreach Agencies",
   "icon": "assets/wiki-icons/a645326fe469433a.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁建筑：外星拓展中介"
   ],
   "groups": []
  },
  {
   "id": "tech_galactic_ambitions",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "星际扩张",
   "en": "Stellar Expansion",
   "icon": "assets/wiki-icons/9c6b3005aec0068f.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "空间站容量：+2"
   ],
   "groups": []
  },
  {
   "id": "tech_interstellar_campaigns",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 2,
   "name": "星际战役",
   "en": "Interstellar Campaigns",
   "icon": "assets/wiki-icons/9b73bd4f62bd0d70.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "宣称影响力花费：-10%",
    "厌战度获得：-10%"
   ],
   "groups": [
    [
     "tech_galactic_ambitions"
    ]
   ]
  },
  {
   "id": "tech_galactic_campaigns",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 4,
   "name": "星河战役",
   "en": "Galactic Campaigns",
   "icon": "assets/wiki-icons/36f88b188e5d5450.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "宣称影响力花费：-10%",
    "厌战度获得：-10%"
   ],
   "groups": [
    [
     "tech_interstellar_campaigns"
    ]
   ]
  },
  {
   "id": "tech_existential_campaigns",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "存亡运动",
   "en": "Existential Campaigns",
   "icon": "assets/symbols/tech_existential_campaigns.svg",
   "cost": 24000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁宣战理由：存在抹除"
   ],
   "groups": [
    [
     "tech_galactic_campaigns"
    ]
   ]
  },
  {
   "id": "tech_manifest_destiny",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 4,
   "name": "昭昭天命",
   "en": "Manifest Destiny",
   "icon": "assets/wiki-icons/db92d529228dded0.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "空间站容量：+2"
   ],
   "groups": [
    [
     "tech_galactic_ambitions"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_starbase_capacity",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 5,
   "name": "星际扩张",
   "en": "Interstellar Expansion",
   "icon": "assets/wiki-icons/d4d950e7c42e82ac.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": 5,
   "desc": [
    "空间站容量：+1"
   ],
   "groups": [
    [
     "tech_galactic_ambitions"
    ]
   ]
  },
  {
   "id": "tech_alien_life_studies",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "异种生物学",
   "en": "Xenology",
   "icon": "assets/wiki-icons/e6250420bb4565fb.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "解锁建筑：异星动物园"
   ],
   "groups": []
  },
  {
   "id": "tech_ascension_theory",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 4,
   "name": "飞升理论",
   "en": "Ascension Theory",
   "icon": "assets/symbols/tech_ascension_theory.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁飞升天赋槽：+1",
    "解锁特性：凝聚力野望"
   ],
   "groups": []
  },
  {
   "id": "tech_lathe_preserver",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "突触保存器",
   "en": "Synaptic Preserver",
   "icon": "assets/symbols/tech_lathe_preserver.svg",
   "cost": 30000,
   "weight": 30,
   "rare": true,
   "desc": [
    "解锁建筑：突触保存器"
   ],
   "groups": []
  },
  {
   "id": "tech_archeology_lab_ancrel",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 2,
   "name": "策展人考古实验室",
   "en": "Curator Archaeology Lab",
   "icon": "assets/symbols/tech_archeology_lab_ancrel.svg",
   "cost": 2000,
   "weight": 85,
   "rare": true,
   "desc": [
    "考古技能：+2",
    "解锁部件：策展人考古实验室"
   ],
   "groups": []
  },
  {
   "id": "tech_executive_retreat",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "高管休闲项目",
   "en": "Executive Leisure Program",
   "icon": "assets/wiki-icons/e74059edc5ea0178.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁建筑：高管度假村"
   ],
   "groups": []
  },
  {
   "id": "tech_growth_chamber_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "发育室",
   "en": "Growth Chamber",
   "icon": "assets/wiki-icons/3104ff5f608b0355.png",
   "cost": 10000,
   "weight": 40,
   "factor": 3,
   "desc": [
    "解锁恒星基地建筑：轨道发育室、发育室",
    "解锁恒星基地模块：发育室"
   ],
   "groups": [
    [
     "tech_stingers"
    ],
    [
     "tech_mauler_growth_1",
     "tech_stinger_growth_1",
     "tech_weaver_growth_1",
     "tech_harbinger_growth_1"
    ]
   ]
  },
  {
   "id": "tech_growth_chamber_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "先进发育室",
   "en": "Advanced Growth Chamber",
   "icon": "assets/wiki-icons/508ff88eff5a8883.png",
   "cost": 12000,
   "weight": 35,
   "factor": 3,
   "desc": [
    "升级恒星基地建筑：发育室",
    "解锁恒星基地建筑：发育室"
   ],
   "groups": [
    [
     "tech_growth_chamber_1"
    ],
    [
     "tech_mauler_growth_2",
     "tech_stinger_growth_2",
     "tech_weaver_growth_2",
     "tech_harbinger_growth_2"
    ]
   ]
  },
  {
   "id": "tech_neural_implants",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 1,
   "name": "神经植入体",
   "en": "Neural Implants",
   "icon": "assets/wiki-icons/38017016f191320e.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁恒星基地建筑：轨道奴隶处理中心",
    "解锁陆军：奴隶部队、憎恶",
    "解锁建筑：奴隶处理设施"
   ],
   "groups": []
  },
  {
   "id": "tech_slave_colonies",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "奴隶星球",
   "en": "Thrall-Worlds",
   "icon": "assets/wiki-icons/aafd150e8bc6e502.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁决议：建立奴隶星球"
   ],
   "groups": [
    [
     "tech_neural_implants"
    ]
   ]
  },
  {
   "id": "tech_lathe_life_support",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "突触维持器",
   "en": "Synaptic Sustainer",
   "icon": "assets/symbols/tech_lathe_life_support.svg",
   "cost": 30000,
   "weight": 30,
   "rare": true,
   "desc": [
    "解锁建筑：突触维持器"
   ],
   "groups": []
  },
  {
   "id": "tech_genome_mapping",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "基因图谱",
   "en": "Genome Mapping",
   "icon": "assets/wiki-icons/2633efc1d9f9d504.png",
   "cost": 1000,
   "weight": 100,
   "factor": 1.5,
   "desc": [
    "人口增长速度：+10%"
   ],
   "groups": []
  },
  {
   "id": "tech_vitality_boosters",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "活性增强剂",
   "en": "Vitality Boosters",
   "icon": "assets/wiki-icons/28c4e1da584177d4.png",
   "cost": 2500,
   "weight": 75,
   "factor": 1.5,
   "desc": [
    "领袖寿命：+10"
   ],
   "groups": [
    [
     "tech_genome_mapping"
    ]
   ]
  },
  {
   "id": "tech_selected_lineages",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "择优血脉",
   "en": "Selected Lineages",
   "icon": "assets/symbols/tech_selected_lineages.svg",
   "cost": 5000,
   "weight": 60,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁政策：择优血脉"
   ],
   "groups": [
    [
     "tech_vitality_boosters"
    ]
   ]
  },
  {
   "id": "tech_capacity_boosters",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "能力增强",
   "en": "Capacity Boosters",
   "icon": "assets/symbols/tech_capacity_boosters.svg",
   "cost": 12000,
   "weight": 35,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁政策：能力增强"
   ],
   "groups": [
    [
     "tech_selected_lineages"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_leader_life_span",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "细胞活力",
   "en": "Cell Revitalization",
   "icon": "assets/wiki-icons/465a02b8e7a394ac.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "领袖寿命：+5"
   ],
   "groups": [
    [
     "tech_vitality_boosters"
    ]
   ]
  },
  {
   "id": "tech_subdermal_stimulation",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "皮下刺激",
   "en": "Subdermal Stimulation",
   "icon": "assets/symbols/tech_subdermal_stimulation.svg",
   "cost": 2500,
   "weight": 75,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "陆军士气：+10%",
    "解锁特性：化学极乐"
   ],
   "groups": [
    [
     "tech_genome_mapping"
    ]
   ]
  },
  {
   "id": "tech_tracking_implants",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 4,
   "name": "追踪植入体",
   "en": "Tracking Implants",
   "icon": "assets/symbols/tech_tracking_implants.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁法令：跟踪植入体"
   ],
   "groups": [
    [
     "tech_subdermal_stimulation"
    ],
    [
     "tech_galactic_bureaucracy"
    ]
   ]
  },
  {
   "id": "tech_epigenetic_triggers",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "表观遗传学触发器",
   "en": "Epigenetic Triggers",
   "icon": "assets/wiki-icons/2629eb74f6139e79.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁特性：表观遗传学触发器",
    "解锁特性：提升"
   ],
   "groups": [
    [
     "tech_genome_mapping"
    ]
   ]
  },
  {
   "id": "tech_morphogenetic_field_mastery",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "形态发生学精通",
   "en": "Morphogenetic Field Mastery",
   "icon": "assets/symbols/tech_morphogenetic_field_mastery.svg",
   "cost": 8000,
   "weight": 45,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁陆军：异形部队"
   ],
   "groups": [
    [
     "tech_epigenetic_triggers"
    ]
   ]
  },
  {
   "id": "tech_cloning",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "克隆",
   "en": "Cloning",
   "icon": "assets/wiki-icons/6b01fece707d8eb9.png",
   "cost": 2500,
   "weight": 75,
   "factor": 1.5,
   "desc": [
    "解锁建筑：克隆仓"
   ],
   "groups": [
    [
     "tech_genome_mapping"
    ]
   ]
  },
  {
   "id": "tech_gene_banks",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "基因库",
   "en": "Gene Banks",
   "icon": "assets/symbols/tech_gene_banks.svg",
   "cost": 3000,
   "weight": 70,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁陆军：克隆人部队"
   ],
   "groups": [
    [
     "tech_cloning"
    ]
   ]
  },
  {
   "id": "tech_gene_tailoring",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "基因剪裁",
   "en": "Gene Tailoring",
   "icon": "assets/wiki-icons/4a9f12276aff1108.png",
   "cost": 4000,
   "weight": 65,
   "factor": 2,
   "desc": [
    "有机体物种修饰点：+2",
    "解锁特性：基因修饰、自我修饰"
   ],
   "groups": [
    [
     "tech_genome_mapping"
    ]
   ]
  },
  {
   "id": "tech_glandular_acclimation",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "腺体适应",
   "en": "Glandular Acclimation",
   "icon": "assets/wiki-icons/111d1d29a8682b4d.png",
   "cost": 6000,
   "weight": 50,
   "factor": 1.5,
   "desc": [
    "解锁特性：宜居性修饰",
    "解锁建筑：尸解仙堂"
   ],
   "groups": [
    [
     "tech_gene_tailoring"
    ]
   ]
  },
  {
   "id": "tech_gene_expressions",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "基因定向表达",
   "en": "Targeted Gene Expressions",
   "icon": "assets/symbols/tech_gene_expressions.svg",
   "cost": 6000,
   "weight": 50,
   "rare": true,
   "desc": [
    "解锁物种修饰：职业基因编辑"
   ],
   "groups": [
    [
     "tech_gene_tailoring"
    ]
   ]
  },
  {
   "id": "tech_gene_seed_purification",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "基因种子纯化",
   "en": "Gene Seed Purification",
   "icon": "assets/symbols/tech_gene_seed_purification.svg",
   "cost": 8000,
   "weight": 45,
   "rare": true,
   "desc": [
    "解锁陆军：基因战士部队"
   ],
   "groups": [
    [
     "tech_gene_tailoring"
    ]
   ]
  },
  {
   "id": "tech_fe_fortress_1",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "重盾垣壁",
   "en": "Aspis Bastion",
   "icon": "assets/symbols/tech_fe_fortress_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：重盾垣壁"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_fortress_2",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "神盾基地",
   "en": "Aegis Complex",
   "icon": "assets/symbols/tech_fe_fortress_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：神盾基地"
   ],
   "groups": [
    [
     "tech_fe_fortress_1"
    ]
   ]
  },
  {
   "id": "tech_weavers",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "织蛛",
   "en": "Weavers",
   "icon": "assets/wiki-icons/e34775de2b70cae0.png",
   "cost": 1000,
   "weight": 100,
   "start": true,
   "desc": [
    "解锁舰船类型：成长体织蛛"
   ],
   "groups": [
    [
     "tech_maulers"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_fire_rate_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "织蛛生物场发生器",
   "en": "Weaver Biofield Generators",
   "icon": "assets/wiki-icons/2e601476e08d983f.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "解锁部件：织蛛生物场发生器"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_fire_rate_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "织蛛增益发射器",
   "en": "Weaver Booster Blaster",
   "icon": "assets/wiki-icons/a7910b71470c7ae4.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁部件：织蛛增益发射器"
   ],
   "groups": [
    [
     "tech_weaver_bio_fire_rate_1"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_fire_rate_3",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "织蛛有机科技增幅器",
   "en": "Weaver Organo-Tech Amplifier",
   "icon": "assets/wiki-icons/1fdd3bfaf26da294.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：织蛛有机科技增幅器"
   ],
   "groups": [
    [
     "tech_weaver_bio_fire_rate_2"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_fire_rate_4",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "织蛛光环投射器",
   "en": "Weaver Aura Caster",
   "icon": "assets/wiki-icons/a64b75e40f3c8324.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：织蛛光环投射器"
   ],
   "groups": [
    [
     "tech_weaver_bio_fire_rate_3"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_fire_rate_5",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "织蛛迅捷射击器",
   "en": "Weaver Swift Shooter",
   "icon": "assets/wiki-icons/976cace94bc09d80.png",
   "cost": 16000,
   "weight": 30,
   "desc": [
    "解锁部件：织蛛迅捷射击器"
   ],
   "groups": [
    [
     "tech_weaver_bio_fire_rate_4"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_fire_rate_6",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "织蛛造波器",
   "en": "Weaver Wave Maker",
   "icon": "assets/symbols/tech_weaver_bio_fire_rate_6.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "desc": [
    "解锁部件：织蛛造波器"
   ],
   "groups": [
    [
     "tech_weaver_bio_fire_rate_5"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_fire_rate_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "装填阻扰器",
   "en": "Reload Jammer",
   "icon": "assets/wiki-icons/20cff38d4d635fd0.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "解锁部件：装填阻扰器"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_fire_rate_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "火力干扰器",
   "en": "Fire Disrupter",
   "icon": "assets/wiki-icons/37d0affbf3752448.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁部件：火力干扰器"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_fire_rate_1"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_fire_rate_3",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "心智导弹",
   "en": "Mind Missiles",
   "icon": "assets/wiki-icons/0ed84805dea70caa.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：心智导弹"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_fire_rate_2"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_fire_rate_4",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "降解射线",
   "en": "Degradation Beams",
   "icon": "assets/wiki-icons/0a62b43531e81b74.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：降解射线"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_fire_rate_3"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_fire_rate_5",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "恶魔压制器",
   "en": "Fiend Disabler",
   "icon": "assets/wiki-icons/052b1f89df52ef6c.png",
   "cost": 16000,
   "weight": 30,
   "desc": [
    "解锁部件：恶魔压制器"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_fire_rate_4"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_anti_fire_rate_6",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "追迹中止器",
   "en": "Tracker Stopper",
   "icon": "assets/symbols/tech_weaver_bio_anti_fire_rate_6.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "desc": [
    "解锁部件：追迹中止器"
   ],
   "groups": [
    [
     "tech_weaver_bio_anti_fire_rate_5"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_healing_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "孢子发射器",
   "en": "Spore Launcher",
   "icon": "assets/wiki-icons/6d38282830009b79.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "解锁部件：孢子发射器"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_healing_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "改良孢子发射器",
   "en": "Improved Spore Launcher",
   "icon": "assets/wiki-icons/a429fc89684f699c.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁部件：改良孢子发射器"
   ],
   "groups": [
    [
     "tech_weaver_bio_healing_1"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_healing_3",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "先进孢子发射器",
   "en": "Advanced Spore Launcher",
   "icon": "assets/wiki-icons/195be474f6c28c15.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：先进孢子发射器"
   ],
   "groups": [
    [
     "tech_weaver_bio_healing_2"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_healing_4",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "适应性孢子发射器",
   "en": "Adaptive Spore Launcher",
   "icon": "assets/wiki-icons/b0936381a76f5f04.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：适应性孢子发射器"
   ],
   "groups": [
    [
     "tech_weaver_bio_healing_3"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_healing_5",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "智慧适应性孢子发射器",
   "en": "Intelligent Adaptive Spore Launcher",
   "icon": "assets/wiki-icons/c54187dd84c6ce61.png",
   "cost": 16000,
   "weight": 30,
   "desc": [
    "解锁部件：智慧适应性孢子发射器"
   ],
   "groups": [
    [
     "tech_weaver_bio_healing_4"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_healing_6",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "再生孢子",
   "en": "Rebirth Spores",
   "icon": "assets/symbols/tech_weaver_bio_healing_6.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "desc": [
    "解锁部件：再生孢子"
   ],
   "groups": [
    [
     "tech_weaver_bio_healing_5"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_confuser_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "幽暗孢子",
   "en": "Gloom Spores",
   "icon": "assets/wiki-icons/d127700d1feeab35.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "解锁部件：幽暗孢子"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_confuser_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "缠结脉冲",
   "en": "Tangle Pulse",
   "icon": "assets/wiki-icons/813a30048119d473.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁部件：缠结脉冲"
   ],
   "groups": [
    [
     "tech_weaver_bio_confuser_1"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_confuser_3",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "神经浩劫",
   "en": "Neuro Scourge",
   "icon": "assets/wiki-icons/de1415bf4f1199ee.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：神经浩劫"
   ],
   "groups": [
    [
     "tech_weaver_bio_confuser_2"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_confuser_4",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "废墟倒钩",
   "en": "Ruin Barbs",
   "icon": "assets/wiki-icons/b0bbf37326b07fbb.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：废墟倒钩"
   ],
   "groups": [
    [
     "tech_weaver_bio_confuser_3"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_confuser_5",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "陷阱飞镖",
   "en": "Snare Darts",
   "icon": "assets/wiki-icons/506c4dd70c1eb5b3.png",
   "cost": 16000,
   "weight": 30,
   "desc": [
    "解锁部件：陷阱飞镖"
   ],
   "groups": [
    [
     "tech_weaver_bio_confuser_4"
    ]
   ]
  },
  {
   "id": "tech_weaver_bio_confuser_6",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "浩劫风暴",
   "en": "Havoc Storm",
   "icon": "assets/symbols/tech_weaver_bio_confuser_6.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "desc": [
    "解锁部件：浩劫风暴"
   ],
   "groups": [
    [
     "tech_weaver_bio_confuser_5"
    ]
   ]
  },
  {
   "id": "tech_weaver_build_speed",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "标准织蛛孵化",
   "en": "Standardized Weaver Incubation",
   "icon": "assets/wiki-icons/6b8773e1a2ba8aa9.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "织蛛建造花费：-5%",
    "织蛛建造速度：+25%",
    "成长体织蛛建造速度：+25%",
    "成熟体织蛛建造速度：+25%",
    "完全体织蛛建造速度：+25%",
    "成长体织蛛子嗣建造速度：+25%",
    "成熟体织蛛子嗣建造速度：+25%",
    "完全体织蛛子嗣建造速度：+25%"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_weaver_growth_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "改进织蛛孵化",
   "en": "Improved Weaver Development",
   "icon": "assets/wiki-icons/72b2057ad2723a53.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "舰队指挥上限：+20",
    "解锁舰船类型：成熟体织蛛"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_weaver_growth_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "先进织蛛发育",
   "en": "Advanced Weaver Development",
   "icon": "assets/wiki-icons/147c51e99ea2ac45.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁舰船类型：完全体织蛛"
   ],
   "groups": [
    [
     "tech_weaver_growth_1"
    ]
   ]
  },
  {
   "id": "tech_harbingers",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "孵后",
   "en": "Harbingers",
   "icon": "assets/wiki-icons/18af0fdddd16f9dd.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "舰队指挥上限：+40",
    "解锁舰船类型：成长体孵后"
   ],
   "groups": [
    [
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_harbinger_growth_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "改进孵后孵化",
   "en": "Improved Harbinger Development",
   "icon": "assets/wiki-icons/09cfadb6a505bd4d.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁舰船类型：成熟体孵后"
   ],
   "groups": [
    [
     "tech_harbingers"
    ]
   ]
  },
  {
   "id": "tech_harbinger_growth_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "改进孵后发育",
   "en": "Advanced Harbinger Development",
   "icon": "assets/wiki-icons/e5cf5f9d1ae6e04e.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "解锁舰船类型：完全体孵后"
   ],
   "groups": [
    [
     "tech_harbinger_growth_1"
    ]
   ]
  },
  {
   "id": "tech_stingers",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "刺蜂",
   "en": "Stingers",
   "icon": "assets/wiki-icons/c2013de4ca3428f4.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "舰队指挥上限：+40",
    "解锁舰船类型：成长体刺蜂"
   ],
   "groups": [
    [
     "tech_harbingers"
    ]
   ]
  },
  {
   "id": "tech_stinger_build_speed",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "标准刺蜂孵化",
   "en": "Standardized Stinger Incubation",
   "icon": "assets/wiki-icons/36b5cbaad219341c.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "刺蜂建造花费：-5%",
    "刺蜂建造速度：+25%",
    "成长体刺蜂建造速度：+25%",
    "成熟体刺蜂建造速度：+25%",
    "完全体刺蜂建造速度：+25%",
    "成长体刺蜂子嗣建造速度：+25%",
    "成熟体刺蜂子嗣建造速度：+25%",
    "完全体刺蜂子嗣建造速度：+25%"
   ],
   "groups": [
    [
     "tech_stingers"
    ]
   ]
  },
  {
   "id": "tech_stinger_growth_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "改进刺蜂孵化",
   "en": "Improved Stinger Development",
   "icon": "assets/wiki-icons/28c3648d0b8987d9.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁舰船类型：成熟体刺蜂"
   ],
   "groups": [
    [
     "tech_stingers"
    ]
   ]
  },
  {
   "id": "tech_stinger_growth_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "先进刺蜂发育",
   "en": "Advanced Stinger Development",
   "icon": "assets/wiki-icons/d952dfad576aa6e9.png",
   "cost": 12000,
   "weight": 35,
   "desc": [
    "解锁舰船类型：完全体刺蜂"
   ],
   "groups": [
    [
     "tech_stinger_growth_1"
    ]
   ]
  },
  {
   "id": "tech_harbinger_build_speed",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "标准孵后孵化",
   "en": "Standardized Harbinger Incubation",
   "icon": "assets/wiki-icons/2cb0da92b748ad71.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "孵后建造花费：-5%",
    "孵后建造速度：+25%",
    "成长体孵后建造速度：+25%",
    "成熟体孵后建造速度：+25%",
    "完全体孵后建造速度：+25%",
    "成长体孵后子嗣建造速度：+25%",
    "成熟体孵后子嗣建造速度：+25%",
    "完全体孵后子嗣建造速度：+25%"
   ],
   "groups": [
    [
     "tech_harbingers"
    ]
   ]
  },
  {
   "id": "tech_society_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "异星生物学",
   "en": "Xenobiology",
   "icon": "assets/wiki-icons/d0a633ca39fed239.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁特化：社会生态观测站",
    "解锁建筑：异星生物实验室"
   ],
   "groups": [
    [
     "tech_basic_science_lab_1"
    ]
   ]
  },
  {
   "id": "tech_society_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "神经编织",
   "en": "Neural Weaving",
   "icon": "assets/wiki-icons/62d70eb55cb6d11d.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁建筑：神经遗传学院"
   ],
   "groups": [
    [
     "tech_society_1"
    ]
   ]
  },
  {
   "id": "tech_society_3",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "生物构造合成",
   "en": "Biostructural Synthesis",
   "icon": "assets/wiki-icons/a496484286621ebe.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "解锁建筑：生命系统综合楼"
   ],
   "groups": [
    [
     "tech_society_2"
    ]
   ]
  },
  {
   "id": "tech_lathe_cogitator",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "突触沉思器",
   "en": "Synaptic Cogitator",
   "icon": "assets/symbols/tech_lathe_cogitator.svg",
   "cost": 30000,
   "weight": 30,
   "rare": true,
   "desc": [
    "解锁建筑：突触沉思器"
   ],
   "groups": []
  },
  {
   "id": "tech_adaptive_combat_algorithms",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 2,
   "name": "自适应作战算法",
   "en": "Adaptive Combat Algorithms",
   "icon": "assets/wiki-icons/b96aa14af2141165.png",
   "cost": 2500,
   "weight": 75,
   "factor": 1.5,
   "desc": [
    "解锁陆军：机械战甲部队、高级战斗智能人军"
   ],
   "groups": []
  },
  {
   "id": "tech_biomechanics",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "生物力学",
   "en": "Biomechanics",
   "icon": "assets/symbols/tech_biomechanics.svg",
   "cost": 10000,
   "weight": 40,
   "rare": true,
   "desc": [
    "解锁陆军：巨型战体、超级战争智能人"
   ],
   "groups": [
    [
     "tech_adaptive_combat_algorithms"
    ]
   ]
  },
  {
   "id": "tech_fe_clinic_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "分子焕活所",
   "en": "Molecular-Revitalization Institute",
   "icon": "assets/symbols/tech_fe_clinic_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：分子焕活所"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_clinic_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "生物再生所",
   "en": "Bioregeneration Institute",
   "icon": "assets/symbols/tech_fe_clinic_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：生物再生所"
   ],
   "groups": [
    [
     "tech_fe_clinic_1"
    ]
   ]
  },
  {
   "id": "tech_fe_nourishment_1",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "营养复合体",
   "en": "Nourishment Complex",
   "icon": "assets/symbols/tech_fe_nourishment_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：营养复合体"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_nourishment_2",
   "domain": "society",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "营养中心",
   "en": "Nourishment Center",
   "icon": "assets/symbols/tech_fe_nourishment_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：营养中心"
   ],
   "groups": [
    [
     "tech_fe_nourishment_1"
    ]
   ]
  },
  {
   "id": "tech_interstellar_fleet_traditions",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 2,
   "name": "星际舰队传统",
   "en": "Interstellar Fleet Traditions",
   "icon": "assets/wiki-icons/2f3ccbd335490e69.png",
   "cost": 2500,
   "weight": 75,
   "factor": 3,
   "desc": [
    "解锁恒星基地建筑：舰队学院、舰队后勤办公室"
   ],
   "groups": []
  },
  {
   "id": "tech_refit_standards",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 3,
   "name": "改装标准",
   "en": "Refit Standards",
   "icon": "assets/wiki-icons/e396265334ee04ca.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "舰船建造速度：+10%",
    "舰船维护费：-5%"
   ],
   "groups": [
    [
     "tech_interstellar_fleet_traditions"
    ]
   ]
  },
  {
   "id": "tech_command_matrix",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 3,
   "name": "指挥矩阵",
   "en": "Command Matrix",
   "icon": "assets/wiki-icons/aff3b74f163ccb50.png",
   "cost": 6000,
   "weight": 50,
   "factor": 3,
   "desc": [
    "舰船武器射速：+5%",
    "解锁恒星基地建筑：指挥中心"
   ],
   "groups": [
    [
     "tech_refit_standards"
    ]
   ]
  },
  {
   "id": "tech_wilderness_terraform",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 0,
   "name": "行星萌芽",
   "en": "Planetary Germination",
   "icon": "assets/wiki-icons/3a169441461f293d.png",
   "cost": 500,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁特性：环境改造"
   ],
   "groups": []
  },
  {
   "id": "tech_volcanic_forge",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "火山熔炉",
   "en": "Volcanic Forge",
   "icon": "assets/symbols/tech_volcanic_forge.svg",
   "cost": 2500,
   "weight": 85,
   "rare": true,
   "desc": [
    "解锁建筑：火山熔炉、火山铸造厂"
   ],
   "groups": []
  },
  {
   "id": "tech_psionic_suppression",
   "domain": "society",
   "area": "society",
   "category": "灵能学",
   "tier": 2,
   "name": "灵能压制",
   "en": "Psionic Suppression",
   "icon": "assets/wiki-icons/4c131093c0b18aae.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁建筑：灵能抑制器",
    "解锁巨型结构：虚境封印"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_security_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "司法复合体",
   "en": "Justice Complex",
   "icon": "assets/symbols/tech_fe_security_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：司法复合体"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_security_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "司法殿堂",
   "en": "Ziggurat of Justice",
   "icon": "assets/symbols/tech_fe_security_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：司法殿堂"
   ],
   "groups": [
    [
     "tech_fe_security_1"
    ]
   ]
  },
  {
   "id": "tech_housing_agrarian_idyll",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "农业乌托邦",
   "en": "Agrarian Utopias",
   "icon": "assets/wiki-icons/a8a87030fe39edf3.png",
   "cost": 4000,
   "weight": 65,
   "factor": 1.5,
   "desc": [
    "每个农业区划提供的住房：+200"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_market_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "星系贸易中心",
   "en": "Galactic Commerce Hub",
   "icon": "assets/symbols/tech_fe_market_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：星系贸易中心"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_market_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "星际贸易枢纽",
   "en": "Interstellar Commerce Nexus",
   "icon": "assets/symbols/tech_fe_market_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：星际贸易枢纽"
   ],
   "groups": [
    [
     "tech_fe_market_1"
    ]
   ]
  },
  {
   "id": "tech_arcane_deciphering",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 2,
   "name": "奥术解密",
   "en": "Arcane Deciphering",
   "icon": "assets/symbols/tech_arcane_deciphering.svg",
   "cost": 3000,
   "weight": 70,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁特性：稀有文物逆向工程",
    "逆向工程有机会获得堕落帝国建筑。通过此途径获得的建筑也能升级。"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_dome_1",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "天空穹顶",
   "en": "Sky Dome",
   "icon": "assets/symbols/tech_fe_dome_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：天空穹顶"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_dome_2",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "九天穹顶",
   "en": "Empyrean Dome",
   "icon": "assets/symbols/tech_fe_dome_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：九天穹顶"
   ],
   "groups": [
    [
     "tech_fe_dome_1"
    ]
   ]
  },
  {
   "id": "tech_archaeo_pk_devolving_beam",
   "domain": "society",
   "area": "society",
   "category": "考古学",
   "tier": 5,
   "name": "降智光束",
   "en": "Devolving Beam",
   "icon": "assets/symbols/tech_archaeo_pk_devolving_beam.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：降智光束"
   ],
   "groups": []
  },
  {
   "id": "tech_artificial_moral_codes",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "人工道德规范",
   "en": "Artificial Moral Codes",
   "icon": "assets/wiki-icons/fb6275174eafb024.png",
   "cost": 3000,
   "weight": 75,
   "factor": 1.5,
   "desc": [
    "犯罪度：-15%",
    "舒适度：+5%",
    "解锁法令：网道娱乐"
   ],
   "groups": []
  },
  {
   "id": "tech_penal_colonies",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "流放地",
   "en": "Penal Colonies",
   "icon": "assets/symbols/tech_penal_colonies.svg",
   "cost": 3000,
   "weight": 70,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁决议：建立流放地"
   ],
   "groups": [
    [
     "tech_artificial_moral_codes"
    ]
   ]
  },
  {
   "id": "tech_resort_colonies",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "度假星球",
   "en": "Resort Worlds",
   "icon": "assets/wiki-icons/be4de3d7870b883e.png",
   "cost": 3000,
   "weight": 70,
   "factor": 1.5,
   "desc": [
    "解锁决议：建立度假星球"
   ],
   "groups": [
    [
     "tech_artificial_moral_codes"
    ]
   ]
  },
  {
   "id": "tech_synthetic_thought_patterns",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "综合思维模式",
   "en": "Synthetic Thought Patterns",
   "icon": "assets/wiki-icons/9eb181d4df69c3f9.png",
   "cost": 6000,
   "weight": 50,
   "factor": 1.5,
   "desc": [
    "岗位产出的资源：+2.5%"
   ],
   "groups": [
    [
     "tech_artificial_moral_codes"
    ]
   ]
  },
  {
   "id": "tech_basic_industry",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 0,
   "name": "工业基地",
   "en": "Industrial Base",
   "icon": "assets/wiki-icons/7cfddddf0d17b641.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁特化：虚空熔炉",
    "解锁恒星基地模块：采矿阵列",
    "解锁建筑：资源仓库、合金铸造厂、民用工业体、协同物流中心、熔炼热窑、地下贮库"
   ],
   "groups": []
  },
  {
   "id": "tech_mining_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "地热水力压裂",
   "en": "Geothermal Fracking",
   "icon": "assets/wiki-icons/311e62890a243a12.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "矿工产出的矿物：+5%",
    "解锁建筑：地核钻穿阵列"
   ],
   "groups": [
    [
     "tech_basic_industry"
    ]
   ]
  },
  {
   "id": "tech_mining_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "地心开采",
   "en": "Deep Core Mining",
   "icon": "assets/wiki-icons/2b322aa73af3ae93.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "矿工产出的矿物：+5%",
    "解锁建筑：地震挖掘场"
   ],
   "groups": [
    [
     "tech_mining_1"
    ]
   ]
  },
  {
   "id": "tech_mining_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 3,
   "name": "矿物分离",
   "en": "Mineral Isolation",
   "icon": "assets/wiki-icons/a9f0c2b4ffbc944c.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "矿工产出的矿物：+5%",
    "解锁建筑：深壳提取网格"
   ],
   "groups": [
    [
     "tech_mining_2"
    ]
   ]
  },
  {
   "id": "tech_mineral_purification_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "矿物提纯",
   "en": "Mineral Purification",
   "icon": "assets/wiki-icons/3e4b8bdab6edbb24.png",
   "cost": 1500,
   "weight": 90,
   "factor": 2,
   "desc": [
    "解锁特化：矿物提取",
    "解锁法令：采矿补贴",
    "解锁建筑：矿物处理站、石质研磨器"
   ],
   "groups": [
    [
     "tech_mining_1"
    ]
   ]
  },
  {
   "id": "tech_mineral_purification_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "先进矿物提纯",
   "en": "Advanced Mineral Purification",
   "icon": "assets/wiki-icons/eae2885af7ae639f.png",
   "cost": 3000,
   "weight": 70,
   "factor": 2,
   "desc": [
    "解锁恒星基地建筑：低重力巨型精炼器",
    "解锁建筑：矿物处理中心、石质采盆"
   ],
   "groups": [
    [
     "tech_mineral_purification_1"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_tile_mineral_output",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "提取模式",
   "en": "Extraction Patterns",
   "icon": "assets/wiki-icons/0c3166dcbdfc4bef.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "岗位产出的矿物：+5%"
   ],
   "groups": [
    [
     "tech_mineral_purification_2"
    ]
   ]
  },
  {
   "id": "tech_powered_exoskeletons",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "动力外骨骼",
   "en": "Powered Exoskeletons",
   "icon": "assets/wiki-icons/650e1d8eed71097a.png",
   "cost": 1000,
   "weight": 100,
   "factor": 1.5,
   "desc": [
    "陆军伤害：+10%",
    "劳工和低级子个体的岗位效率：+5%"
   ],
   "groups": [
    [
     "tech_basic_industry"
    ]
   ]
  },
  {
   "id": "tech_robotic_workers",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "人造劳动力",
   "en": "Artificial Workforce",
   "icon": "assets/wiki-icons/12f859138aea7deb.png",
   "cost": 1500,
   "weight": 90,
   "factor": 1.5,
   "desc": [
    "解锁特性：机器人劳工",
    "解锁建筑：机器人组装厂"
   ],
   "groups": [
    [
     "tech_powered_exoskeletons"
    ]
   ]
  },
  {
   "id": "tech_robomodding",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "机械模板系统",
   "en": "Machine Template System",
   "icon": "assets/wiki-icons/025cd8533e8090ee.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "宜居性：+5%",
    "解锁特性：机器改造"
   ],
   "groups": [
    [
     "tech_robotic_workers"
    ]
   ]
  },
  {
   "id": "tech_robomodding_points_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "交叉模组标准化",
   "en": "Cross-Model Standardization",
   "icon": "assets/wiki-icons/dc956a53925b6870.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "机械体改造点数：+3",
    "机械改造点数：+3"
   ],
   "groups": [
    [
     "tech_robomodding"
    ],
    [
     "tech_droid_workers"
    ]
   ]
  },
  {
   "id": "tech_robomodding_points_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "可替换电路",
   "en": "Fungible Circuitry",
   "icon": "assets/symbols/tech_robomodding_points_2.svg",
   "cost": 8000,
   "weight": 45,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "机械体改造点数：+1",
    "机械改造点数：+1"
   ],
   "groups": [
    [
     "tech_robomodding_points_1"
    ],
    [
     "tech_synthetic_workers"
    ]
   ]
  },
  {
   "id": "tech_robot_assembly_complex",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "机器人装配系统",
   "en": "Robotic Assembly Systems",
   "icon": "assets/symbols/tech_robot_assembly_complex.svg",
   "cost": 8000,
   "weight": 45,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁建筑：机器人装配复合体"
   ],
   "groups": [
    [
     "tech_robomodding"
    ],
    [
     "tech_galactic_administration"
    ]
   ]
  },
  {
   "id": "tech_droid_workers",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "人造专家",
   "en": "Artificial Specialists",
   "icon": "assets/wiki-icons/97614108c9242427.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁特性：智能人劳力",
    "解锁陆军：机器人进攻部队"
   ],
   "groups": [
    [
     "tech_robotic_workers"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_synthetic_workers",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "人造管理层",
   "en": "Artificial Administration",
   "icon": "assets/symbols/tech_synthetic_workers.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "danger": true,
   "desc": [
    "机器人和机械体人口的岗位效率：+10%",
    "解锁特性：合成人劳力"
   ],
   "groups": [
    [
     "tech_droid_workers"
    ],
    [
     "tech_galactic_administration"
    ],
    [
     "tech_sapient_ai"
    ]
   ]
  },
  {
   "id": "tech_synthetic_leaders",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "人造人格矩阵",
   "en": "Artificial Personality Matrix",
   "icon": "assets/wiki-icons/d385d177428f7bc3.png",
   "cost": 12000,
   "weight": 35,
   "desc": [
    "解锁特性：合成人领袖"
   ],
   "groups": [
    [
     "tech_synthetic_workers"
    ]
   ]
  },
  {
   "id": "tech_robomodding_m",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "机械模板系统",
   "en": "Machine Template System",
   "icon": "assets/wiki-icons/da2de6bbf61f1552.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "宜居性：+5%",
    "领袖寿命：+20",
    "解锁特性：机器改造",
    "破碎之环起源的机械物种需要先研究此科技，才能改造宜居性偏好。"
   ],
   "groups": [
    [
     "tech_powered_exoskeletons"
    ]
   ]
  },
  {
   "id": "tech_binary_motivators",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 3,
   "name": "二进制内驱程序",
   "en": "Binary Motivators",
   "icon": "assets/wiki-icons/61782971a2e26f32.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "机械体改造点数：+3",
    "机械改造点数：+3"
   ],
   "groups": [
    [
     "tech_robomodding_m"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_nanite_assemblers",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "纳米装配机",
   "en": "Nanite Assemblers",
   "icon": "assets/symbols/tech_nanite_assemblers.svg",
   "cost": 8000,
   "weight": 45,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "机械体改造点数：+1",
    "机械改造点数：+1"
   ],
   "groups": [
    [
     "tech_binary_motivators"
    ],
    [
     "tech_galactic_administration"
    ]
   ]
  },
  {
   "id": "tech_mega_assembly",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "巨型装配系统",
   "en": "Mega-Assembly Systems",
   "icon": "assets/symbols/tech_mega_assembly.svg",
   "cost": 8000,
   "weight": 45,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁建筑：机械组装复合体"
   ],
   "groups": [
    [
     "tech_binary_motivators"
    ],
    [
     "tech_galactic_administration"
    ]
   ]
  },
  {
   "id": "tech_integrated_cybernetics",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "整合式义体",
   "en": "Integrated Cybernetics",
   "icon": "assets/wiki-icons/fa4f1dbebae7e06d.png",
   "cost": 3000,
   "weight": 70,
   "factor": 1.5,
   "desc": [
    "宜居性：+5%",
    "陆军伤害：+10%",
    "陆军生命值：+10%"
   ],
   "groups": [
    [
     "tech_powered_exoskeletons"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_alloys_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 1,
   "name": "固态全息铸模",
   "en": "Holographic Casts",
   "icon": "assets/wiki-icons/754f0631ae96bc8f.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁建筑：巨型合金熔炉、合金回收厂、固态光熔炉"
   ],
   "groups": [
    [
     "tech_basic_industry"
    ]
   ]
  },
  {
   "id": "tech_alloys_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 3,
   "name": "纳米分离器",
   "en": "Nano-Separators",
   "icon": "assets/wiki-icons/f0535a68cce0a09c.png",
   "cost": 4000,
   "weight": 65,
   "factor": 2,
   "desc": [
    "解锁恒星基地建筑：高能熔炉、合金处理工厂",
    "解锁建筑：纳米合金工厂、冶金研究实验室、纳米熔炉"
   ],
   "groups": [
    [
     "tech_alloys_1"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_exotic_gases",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "异星天然气精炼",
   "en": "Exotic Gas Refining",
   "icon": "assets/wiki-icons/4b59f786507e4b3b.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "解锁法令：异星天然气燃料、异星天然气强化护盾",
    "解锁建筑：异星天然气精炼厂、异星天然气滤网"
   ],
   "groups": [
    [
     "tech_basic_industry"
    ]
   ]
  },
  {
   "id": "tech_luxuries_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 1,
   "name": "纳米电路装配",
   "en": "Nano-Circuit Assembly",
   "icon": "assets/wiki-icons/cf0c93080b50af76.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁建筑：民用工业中心、再利用中心"
   ],
   "groups": [
    [
     "tech_basic_industry"
    ]
   ]
  },
  {
   "id": "tech_luxuries_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 3,
   "name": "复制机终端",
   "en": "Replicator Kiosks",
   "icon": "assets/wiki-icons/3f3a46fe823b8256.png",
   "cost": 4000,
   "weight": 65,
   "factor": 2,
   "desc": [
    "解锁恒星基地建筑：产业装配线、在轨物流系统",
    "解锁建筑：民用复制厂群、分布式设计中心、极乐构造装置"
   ],
   "groups": [
    [
     "tech_luxuries_1"
    ],
    [
     "tech_colonial_centralization"
    ]
   ]
  },
  {
   "id": "tech_rare_crystals",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "稀有水晶生产",
   "en": "Rare Crystal Manufacturing",
   "icon": "assets/wiki-icons/84d2e1b5990f4dd2.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "解锁法令：水晶传感器、聚焦晶体",
    "解锁建筑：水晶合成厂、卡兰卡水晶合成厂、水晶矿床"
   ],
   "groups": [
    [
     "tech_basic_industry"
    ]
   ]
  },
  {
   "id": "tech_space_construction",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 0,
   "name": "外太空建设",
   "en": "Offworld Construction",
   "icon": "assets/wiki-icons/ee9c701d2f1d8759.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁空间站：研究站",
    "解锁恒星基地模块：工程港"
   ],
   "groups": []
  },
  {
   "id": "tech_mine_betharian",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "贝赛里安精炼",
   "en": "Betharian Refining",
   "icon": "assets/wiki-icons/f903cc8d5b43baa2.png",
   "cost": 1250,
   "weight": 95,
   "factor": 2,
   "desc": [
    "解锁建筑：贝塞里安发电站",
    "解锁特化：贝塞里安处理"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_mine_exotic_gases",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "异星天然气开采",
   "en": "Exotic Gas Extraction",
   "icon": "assets/wiki-icons/4b59f786507e4b3b.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "解锁特化：异星天然气捕获",
    "解锁法令：异星天然气燃料、异星天然气强化护盾",
    "解锁建筑：气体采集井",
    "火山星球可在采矿区划设置天然气开采特化并建造气体采集井。"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_mine_living_metal",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "活体金属",
   "en": "Living Metal",
   "icon": "assets/wiki-icons/b0ac7a054921f0fd.png",
   "cost": 16000,
   "weight": 30,
   "factor": 0.5,
   "desc": [
    "揭示资源：活体金属"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_mine_rare_crystals",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "稀有水晶开采",
   "en": "Rare Crystal Mining",
   "icon": "assets/wiki-icons/c4830343caa0eefb.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "解锁特化：稀有水晶提取",
    "解锁法令：水晶传感器、聚焦晶体",
    "解锁建筑：水晶矿井"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_space_mining_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "零重力精炼厂",
   "en": "Zero-G Refineries",
   "icon": "assets/wiki-icons/518a84eddd9dc369.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "开采站产出的资源：+10%",
    "解锁恒星基地建筑：星云精炼厂",
    "解锁恒星基地模块：星云精炼厂"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_space_mining_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "远距离矿物扫描仪",
   "en": "Long-Range Mineral Scanners",
   "icon": "assets/wiki-icons/cc37e95a005c1f60.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "开采站产出的资源：+10%"
   ],
   "groups": [
    [
     "tech_space_mining_1"
    ]
   ]
  },
  {
   "id": "tech_planetary_engineering",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "行星工程学",
   "en": "Planetary Engineering",
   "icon": "assets/wiki-icons/34d1e13773ff9fd6.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁合同类型：清理障碍",
    "解锁恒星基地模块：行星工程学实验室"
   ],
   "groups": [
    [
     "tech_space_mining_2"
    ],
    [
     "tech_space_exploration"
    ]
   ]
  },
  {
   "id": "tech_civilian_arkship",
   "domain": "society",
   "area": "society",
   "category": "新世界",
   "tier": 3,
   "name": "民用方舟",
   "en": "Civilian Arkships",
   "icon": "assets/wiki-icons/52a80cbcf2286800.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁方舟舰规划类型：民用"
   ],
   "groups": [
    [
     "tech_planetary_engineering"
    ],
    [
     "tech_arkship_construction"
    ]
   ]
  },
  {
   "id": "tech_arkship_planetary_refinery",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "行星再处理器",
   "en": "Planetary Reprocessor",
   "icon": "assets/symbols/tech_arkship_planetary_refinery.svg",
   "cost": 10000,
   "weight": 40,
   "rare": true,
   "desc": [
    "解锁恒星基地模块：行星再处理器"
   ],
   "groups": [
    [
     "tech_planetary_engineering"
    ],
    [
     "tech_arkship_tier_3"
    ]
   ]
  },
  {
   "id": "tech_space_mining_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "矿石切割束",
   "en": "Mineral Cutting Beams",
   "icon": "assets/wiki-icons/a9f5805d2ddd6fdd.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "开采站产出的资源：+10%",
    "解锁恒星基地建筑：采集品处理阵列"
   ],
   "groups": [
    [
     "tech_space_mining_2"
    ]
   ]
  },
  {
   "id": "tech_space_mining_4",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "自动采矿无人机",
   "en": "Autonomous Mining Drones",
   "icon": "assets/wiki-icons/21a005bb854cfebd.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "开采站产出的资源：+10%"
   ],
   "groups": [
    [
     "tech_space_mining_3"
    ]
   ]
  },
  {
   "id": "tech_space_mining_5",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 3,
   "name": "纳米矿物探测器",
   "en": "Nanite Mineral Probes",
   "icon": "assets/wiki-icons/7b00f894351e8bff.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "开采站产出的资源：+10%"
   ],
   "groups": [
    [
     "tech_space_mining_4"
    ]
   ]
  },
  {
   "id": "tech_housing_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "气候控制系统",
   "en": "Weather Control Systems",
   "icon": "assets/wiki-icons/e70a7631ebf798b3.png",
   "cost": 2500,
   "weight": 75,
   "factor": 1.5,
   "desc": [
    "每个城市区划提供的住房：+100",
    "格式塔帝国适用于对应的蜂巢区划或中枢区划。"
   ],
   "groups": []
  },
  {
   "id": "tech_paradise_dome",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "田园建筑学",
   "en": "Idyllic Architecture",
   "icon": "assets/wiki-icons/9767a2b28e4fc010.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁建筑：乐土园、乌托邦式公共住房、有机天堂"
   ],
   "groups": [
    [
     "tech_housing_1"
    ]
   ]
  },
  {
   "id": "tech_housing_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 3,
   "name": "反重力工程",
   "en": "Anti-Gravity Engineering",
   "icon": "assets/wiki-icons/02ea8b79669f323b.png",
   "cost": 4000,
   "weight": 65,
   "factor": 1.5,
   "desc": [
    "每个城市区划额外提供的住房：+200",
    "两项住房科技合计：每区划 +300，格式塔帝国同样适用。",
    "解锁建筑：拓展养殖场",
    "解锁恒星基地模块：居住模块"
   ],
   "groups": [
    [
     "tech_housing_1"
    ]
   ]
  },
  {
   "id": "tech_ship_armor_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 0,
   "name": "纳米复合材料",
   "en": "Nanocomposite Materials",
   "icon": "assets/wiki-icons/596a42b672bda690.png",
   "cost": 1000,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：小型纳米构造甲壳、中型纳米构造甲壳、大型纳米构造甲壳、小型纳米复合铁皮质、中型纳米复合铁皮质、大型纳米复合铁皮质、小型纳米装甲、中型纳米装甲、大型纳米装甲、再生型小型纳米装甲、再生型中型纳米装甲、再生型大型纳米装甲、纳米构造甲壳",
    "解锁恒星基地建筑：装甲覆层、再生装甲覆层"
   ],
   "groups": []
  },
  {
   "id": "tech_ship_armor_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 1,
   "name": "瓷金复合材料",
   "en": "Ceramo-Metal Materials",
   "icon": "assets/wiki-icons/195c0512e31c8f2e.png",
   "cost": 1250,
   "weight": 95,
   "factor": 1.25,
   "desc": [
    "陆军生命值：+5%",
    "解锁部件：小型瓷金几丁质甲壳、中型瓷金几丁质甲壳、大型瓷金几丁质甲壳、小型瓷金甲壳铁皮质、中型瓷金甲壳铁皮质、大型瓷金甲壳铁皮质、小型瓷金装甲、中型瓷金装甲、大型瓷金装甲、再生型小型瓷金装甲、再生型中型瓷金装甲、再生型大型瓷金装甲、瓷金几丁质甲壳"
   ],
   "groups": [
    [
     "tech_ship_armor_1"
    ]
   ]
  },
  {
   "id": "tech_advanced_metallurgy_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "陶瓷合金",
   "en": "Ceramo-Metal Alloys",
   "icon": "assets/wiki-icons/2ae7c1b05b4f8f10.png",
   "cost": 2000,
   "weight": 85,
   "factor": 2,
   "desc": [
    "冶金师产出的资源：+5%"
   ],
   "groups": [
    [
     "tech_ship_armor_2"
    ],
    [
     "tech_alloys_1"
    ]
   ]
  },
  {
   "id": "tech_advanced_metallurgy_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 4,
   "name": "耐钢合金",
   "en": "Durasteel-Laced Alloys",
   "icon": "assets/wiki-icons/2c8bfbfbbdc86eda.png",
   "cost": 8000,
   "weight": 45,
   "factor": 2,
   "desc": [
    "冶金师产出的资源：+5%"
   ],
   "groups": [
    [
     "tech_advanced_metallurgy_1"
    ],
    [
     "tech_alloys_2"
    ],
    [
     "tech_ship_armor_4"
    ]
   ]
  },
  {
   "id": "tech_armor_hardeners_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "装甲硬化",
   "en": "Armor Hardening",
   "icon": "assets/wiki-icons/ba06f6e8ec0bb0af.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁部件：反应装甲、反应鳞片",
    "解锁恒星基地建筑：装甲硬化"
   ],
   "groups": [
    [
     "tech_advanced_metallurgy_1"
    ],
    [
     "tech_rare_crystals"
    ]
   ]
  },
  {
   "id": "tech_armor_hardeners_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "自适应装甲硬化",
   "en": "Adaptive Armor Hardening",
   "icon": "assets/wiki-icons/08e512267052e5db.png",
   "cost": 24000,
   "weight": 20,
   "desc": [
    "解锁部件：活性反应装甲、活性反应鳞片"
   ],
   "groups": [
    [
     "tech_armor_hardeners_1"
    ],
    [
     "tech_mine_living_metal"
    ]
   ]
  },
  {
   "id": "tech_ship_armor_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "塑钢材料",
   "en": "Plasteel Materials",
   "icon": "assets/wiki-icons/c40a5875e94ba73a.png",
   "cost": 2500,
   "weight": 75,
   "factor": 1.25,
   "desc": [
    "陆军生命值：+5%",
    "解锁部件：小型塑钢甲壳、中型塑钢甲壳、大型塑钢甲壳、小型塑钢铁皮质、中型塑钢铁皮质、大型塑钢铁皮质、小型塑钢装甲、中型塑钢装甲、大型塑钢装甲、再生型小型塑钢装甲、再生型中型塑钢装甲、再生型大型塑钢装甲、塑钢甲壳"
   ],
   "groups": [
    [
     "tech_ship_armor_2"
    ]
   ]
  },
  {
   "id": "tech_ship_armor_4",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 3,
   "name": "耐钢材料",
   "en": "Durasteel Materials",
   "icon": "assets/wiki-icons/0411ef42d6160986.png",
   "cost": 5000,
   "weight": 60,
   "factor": 1.25,
   "desc": [
    "陆军生命值：+5%",
    "解锁部件：小型耐钢甲壳、中型耐钢甲壳、大型耐钢甲壳、小型耐钢铁皮质、中型耐钢铁皮质、大型耐钢铁皮质、小型耐钢装甲、中型耐钢装甲、大型耐钢装甲、再生型小型耐钢装甲、再生型中型耐钢装甲、再生型大型耐钢装甲、耐钢甲壳"
   ],
   "groups": [
    [
     "tech_ship_armor_3"
    ]
   ]
  },
  {
   "id": "tech_ship_armor_5",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 4,
   "name": "零素材料",
   "en": "Neutronium Materials",
   "icon": "assets/wiki-icons/63acb1289d0e5854.png",
   "cost": 10000,
   "weight": 40,
   "factor": 1.25,
   "desc": [
    "陆军生命值：+5%",
    "解锁部件：小型零素甲壳、中型零素甲壳、大型零素甲壳、小型零素铁皮质、中型零素铁皮质、大型零素铁皮质、小型零素装甲、中型零素装甲、大型零素装甲、再生型小型零素装甲、再生型中型零素装甲、再生型大型零素装甲、零素甲壳"
   ],
   "groups": [
    [
     "tech_ship_armor_4"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_armor_output",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "物质压缩",
   "en": "Matter Compression",
   "icon": "assets/wiki-icons/ec6ac7a323190e0f.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "装甲值：+5%"
   ],
   "groups": [
    [
     "tech_ship_armor_3"
    ]
   ]
  },
  {
   "id": "tech_flak_batteries_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 0,
   "name": "高射炮",
   "en": "Flak Battery",
   "icon": "assets/wiki-icons/59f3035cc63d80e4.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：针刺炮组、高射炮",
    "解锁恒星基地模块：高射炮"
   ],
   "groups": []
  },
  {
   "id": "tech_flak_batteries_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 3,
   "name": "高射加农炮",
   "en": "Flak Cannons",
   "icon": "assets/wiki-icons/79044de9ce00cfcb.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁部件：针刺加农炮、高射加农炮"
   ],
   "groups": [
    [
     "tech_flak_batteries_1"
    ]
   ]
  },
  {
   "id": "tech_flak_batteries_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "重型高射炮",
   "en": "Flak Artillery",
   "icon": "assets/wiki-icons/ae6a7c045386b7f2.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "解锁部件：针刺火炮、重型高射炮"
   ],
   "groups": [
    [
     "tech_flak_batteries_2"
    ]
   ]
  },
  {
   "id": "tech_waystation_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 0,
   "name": "驿站",
   "en": "Waystations",
   "icon": "assets/wiki-icons/d7d1b064eeb75e54.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "空间站容量：+2",
    "解锁空间站：驿站",
    "解锁合约：建造驿站",
    "解锁巨型结构：驿站"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_waystation_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "改良型驿道后勤",
   "en": "Improved Wayline Logistics",
   "icon": "assets/wiki-icons/891ce6b2cf6b5401.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "空间站容量：+4",
    "后勤船上限：+2",
    "后勤船库存上限：+25%",
    "解锁空间站升级：驿港",
    "解锁特化：驿站贸易中心",
    "解锁恒星基地模块：维修舱"
   ],
   "groups": [
    [
     "tech_waystation_1"
    ]
   ]
  },
  {
   "id": "tech_waystation_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "先进驿道后勤",
   "en": "Advanced Wayline Logistics",
   "icon": "assets/wiki-icons/086cc6e47c9f2572.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "空间站容量：+6",
    "后勤船上限：+2",
    "后勤船库存上限：+25%",
    "解锁空间站升级：驿垒",
    "解锁恒星基地模块：后勤枢纽"
   ],
   "groups": [
    [
     "tech_waystation_2"
    ]
   ]
  },
  {
   "id": "tech_orbital_arc_furnace",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "电弧熔炉",
   "en": "Arc Furnace",
   "icon": "assets/symbols/tech_orbital_arc_furnace.svg",
   "cost": 3000,
   "weight": 70,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "电弧熔炉上限：+3",
    "解锁巨型结构：电弧熔炉",
    "升级阶段：赤道环带、钻井泵机、超深钻提取"
   ],
   "groups": []
  },
  {
   "id": "tech_micro_replicators",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "微型复制机",
   "en": "Micro-Replicators",
   "icon": "assets/wiki-icons/3c7521cb3667d375.png",
   "cost": 2500,
   "weight": 75,
   "factor": 1.5,
   "desc": [
    "机械人口组装速度：+10%",
    "解锁建筑：升级版无人机库"
   ],
   "groups": []
  },
  {
   "id": "tech_self_assembling_components",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 3,
   "name": "自动组装部件",
   "en": "Self-Assembling Components",
   "icon": "assets/wiki-icons/9938fd56a37ece2c.png",
   "cost": 6000,
   "weight": 50,
   "factor": 1.5,
   "desc": [
    "机械人口组装速度：+10%"
   ],
   "groups": [
    [
     "tech_micro_replicators"
    ]
   ]
  },
  {
   "id": "tech_thrusters_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 0,
   "name": "化学推进器",
   "en": "Chemical Thrusters",
   "icon": "assets/wiki-icons/6106b6c27dc44286.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：化学推进器",
    "生物舰船部件：化学太空运动器官"
   ],
   "groups": []
  },
  {
   "id": "tech_afterburners_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 1,
   "name": "加力燃烧室",
   "en": "Afterburners",
   "icon": "assets/wiki-icons/4423e19988a9b356.png",
   "cost": 1250,
   "weight": 95,
   "factor": 1.25,
   "desc": [
    "解锁部件：加力燃烧室、机动触手",
    "解锁特化：引擎分流器",
    "解锁恒星基地建筑：加力燃烧室"
   ],
   "groups": [
    [
     "tech_thrusters_1"
    ]
   ]
  },
  {
   "id": "tech_afterburners_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 3,
   "name": "先进加力燃烧室",
   "en": "Advanced Afterburners",
   "icon": "assets/wiki-icons/37b334f136059dd9.png",
   "cost": 5000,
   "weight": 60,
   "factor": 1.25,
   "desc": [
    "解锁部件：先进加力燃烧室、增强机动触手"
   ],
   "groups": [
    [
     "tech_afterburners_1"
    ],
    [
     "tech_thrusters_3"
    ]
   ]
  },
  {
   "id": "tech_thrusters_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 2,
   "name": "离子推进器",
   "en": "Ion Thrusters",
   "icon": "assets/wiki-icons/8728b00deb86b02c.png",
   "cost": 2000,
   "weight": 85,
   "factor": 1.25,
   "desc": [
    "解锁部件：离子推进器",
    "生物舰船部件：离子太空运动器官"
   ],
   "groups": [
    [
     "tech_thrusters_1"
    ]
   ]
  },
  {
   "id": "tech_thrusters_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 3,
   "name": "等离子推进器",
   "en": "Plasma Thrusters",
   "icon": "assets/wiki-icons/07b43587c0775949.png",
   "cost": 4000,
   "weight": 65,
   "factor": 1.25,
   "desc": [
    "解锁部件：等离子推进器",
    "生物舰船部件：等离子太空运动器官"
   ],
   "groups": [
    [
     "tech_thrusters_2"
    ]
   ]
  },
  {
   "id": "tech_thrusters_4",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "脉冲推进器",
   "en": "Impulse Thrusters",
   "icon": "assets/wiki-icons/df202fa8557e0292.png",
   "cost": 8000,
   "weight": 45,
   "factor": 1.25,
   "desc": [
    "解锁部件：脉冲推进器",
    "生物舰船部件：脉冲太空运动器官"
   ],
   "groups": [
    [
     "tech_thrusters_3"
    ]
   ]
  },
  {
   "id": "tech_dark_matter_propulsion",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 5,
   "name": "暗物质推进",
   "en": "Dark Matter Propulsion",
   "icon": "assets/symbols/tech_dark_matter_propulsion.svg",
   "cost": 70000,
   "weight": 1,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁部件：暗物质推进器",
    "生物舰船部件：暗物质太空运动器官"
   ],
   "groups": [
    [
     "tech_thrusters_4"
    ]
   ]
  },
  {
   "id": "tech_missiles_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 0,
   "name": "核导弹",
   "en": "Nuclear Missiles",
   "icon": "assets/wiki-icons/810a50a491f828b9.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：核导弹、瘴气发射器",
    "解锁恒星基地模块：导弹发射台"
   ],
   "groups": []
  },
  {
   "id": "tech_missiles_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 1,
   "name": "聚变核导弹",
   "en": "Fusion Missiles",
   "icon": "assets/wiki-icons/e99f821681edaaf3.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "解锁部件：聚变核导弹、易爆瘴气发射器",
    "解锁特化：导弹发射井"
   ],
   "groups": [
    [
     "tech_missiles_1"
    ],
    [
     "tech_fusion_power"
    ]
   ]
  },
  {
   "id": "tech_missiles_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 2,
   "name": "反物质导弹",
   "en": "Antimatter Missiles",
   "icon": "assets/wiki-icons/9f8cb2c88df7a45f.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "解锁部件：反物质导弹、反物质发射器"
   ],
   "groups": [
    [
     "tech_missiles_2"
    ]
   ]
  },
  {
   "id": "tech_missiles_4",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 3,
   "name": "量子导弹",
   "en": "Quantum Missiles",
   "icon": "assets/wiki-icons/e6680a3a67d9eaf7.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁部件：量子导弹、量子发射器、掠夺者发射器"
   ],
   "groups": [
    [
     "tech_missiles_3"
    ]
   ]
  },
  {
   "id": "tech_missiles_5",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "掠夺者导弹",
   "en": "Marauder Missiles",
   "icon": "assets/wiki-icons/ea161da82164e324.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：掠夺者导弹"
   ],
   "groups": [
    [
     "tech_missiles_4"
    ]
   ]
  },
  {
   "id": "tech_mass_drivers_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 0,
   "name": "质量投射器",
   "en": "Mass Drivers",
   "icon": "assets/wiki-icons/705451b5956c869e.png",
   "cost": 500,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁部件：小型骨片加速器、中型骨片加速器、大型骨片加速器、小型物质加速炮、中型物质加速炮、大型物质加速炮、骨片加速器",
    "解锁恒星基地模块：物质投射炮阵"
   ],
   "groups": []
  },
  {
   "id": "tech_mass_drivers_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 1,
   "name": "线圈炮",
   "en": "Coilguns",
   "icon": "assets/wiki-icons/5b1f84f92775b749.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型生物线圈骨片炮、中型生物线圈骨片炮、大型生物线圈骨片炮、小型线圈炮、中型线圈炮、大型线圈炮、生物线圈骨片炮",
    "解锁特化：弹药生产线"
   ],
   "groups": [
    [
     "tech_mass_drivers_1"
    ]
   ]
  },
  {
   "id": "tech_mass_drivers_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 2,
   "name": "轨道炮",
   "en": "Railguns",
   "icon": "assets/wiki-icons/a9a722643b3f2e30.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型骨片轨道炮、中型骨片轨道炮、大型骨片轨道炮、小型磁轨炮、中型磁轨炮、大型磁轨炮、骨片轨道炮"
   ],
   "groups": [
    [
     "tech_mass_drivers_2"
    ]
   ]
  },
  {
   "id": "tech_mass_drivers_4",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 3,
   "name": "先进轨道炮",
   "en": "Advanced Railguns",
   "icon": "assets/wiki-icons/c53e14c7246d1833.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型先进骨片轨道炮、中型先进骨片轨道炮、大型先进骨片轨道炮、小型先进型磁轨炮、中型先进型磁轨炮、大型先进型磁轨炮、先进骨片轨道炮"
   ],
   "groups": [
    [
     "tech_mass_drivers_3"
    ]
   ]
  },
  {
   "id": "tech_kinetic_artillery_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 3,
   "name": "动能火炮",
   "en": "Kinetic Battery",
   "icon": "assets/wiki-icons/2684dd95df655d96.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "解锁部件：几丁质火炮、动能火炮",
    "解锁恒星基地模块：动能火炮"
   ],
   "groups": [
    [
     "tech_mass_drivers_4"
    ]
   ]
  },
  {
   "id": "tech_kinetic_artillery_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "先进动能火炮",
   "en": "Kinetic Artillery",
   "icon": "assets/wiki-icons/223e041d21baa8e1.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：几丁质巨炮、重塑投射加速器、先进动能火炮",
    "解锁恒星基地模块：重塑投射加速器"
   ],
   "groups": [
    [
     "tech_kinetic_artillery_1"
    ],
    [
     "tech_mass_drivers_5"
    ]
   ]
  },
  {
   "id": "tech_mass_drivers_5",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "高斯炮",
   "en": "Gauss Cannons",
   "icon": "assets/wiki-icons/7a0d65f1fe4b3dcd.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型晶片高斯炮、中型晶片高斯炮、大型晶片高斯炮、小型高斯炮、中型高斯炮、大型高斯炮、晶片高斯炮"
   ],
   "groups": [
    [
     "tech_mass_drivers_4"
    ]
   ]
  },
  {
   "id": "tech_repeatable_weapon_type_kinetic_damage",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 5,
   "name": "高密度弹药",
   "en": "High-Density Munitions",
   "icon": "assets/wiki-icons/3d819d61dc8a7f5b.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "动能武器伤害：+5%"
   ],
   "groups": [
    [
     "tech_mass_drivers_3"
    ]
   ]
  },
  {
   "id": "tech_repeatable_weapon_type_kinetic_fire_rate",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 5,
   "name": "装载效率",
   "en": "Loader Efficiency",
   "icon": "assets/wiki-icons/7908ca775916a5c5.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "动能武器射速：+5%"
   ],
   "groups": [
    [
     "tech_mass_drivers_3"
    ]
   ]
  },
  {
   "id": "tech_autocannons_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 2,
   "name": "机关炮",
   "en": "Autocannons",
   "icon": "assets/wiki-icons/2370eab23df2934f.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型刚毛炮、中型刚毛炮、大型刚毛炮、小型机关炮、中型机关炮、大型机关炮、棘刺炮"
   ],
   "groups": [
    [
     "tech_mass_drivers_2"
    ]
   ]
  },
  {
   "id": "tech_autocannons_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 3,
   "name": "撕裂者机关炮",
   "en": "Ripper Cannons",
   "icon": "assets/wiki-icons/a5ca74df330ca4a1.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型撕裂者刚毛炮、中型撕裂者刚毛炮、大型撕裂者刚毛炮、小型撕裂者机关炮、中型撕裂者机关炮、大型撕裂者机关炮、撕裂者棘刺炮"
   ],
   "groups": [
    [
     "tech_autocannons_1"
    ]
   ]
  },
  {
   "id": "tech_autocannons_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "火风暴机关炮",
   "en": "Stormfire Cannons",
   "icon": "assets/wiki-icons/663d8bf8ae172755.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "陆军伤害：+5%",
    "解锁部件：小型火风暴刚毛炮、中型火风暴刚毛炮、大型火风暴刚毛炮、小型烈焰风暴机关炮、中型烈焰风暴机关炮、大型烈焰风暴机关炮、酸爆棘刺炮"
   ],
   "groups": [
    [
     "tech_autocannons_2"
    ]
   ]
  },
  {
   "id": "tech_starbase_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 0,
   "name": "星港",
   "en": "Starport",
   "icon": "assets/wiki-icons/6ab9b48a0c329629.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁恒星基地升级：星港"
   ],
   "groups": [
    [
     "tech_starbase_1"
    ]
   ]
  },
  {
   "id": "tech_starbase_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "星垒",
   "en": "Starhold",
   "icon": "assets/wiki-icons/b39207533bafbc5e.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁恒星基地升级：星垒"
   ],
   "groups": [
    [
     "tech_starbase_2"
    ]
   ]
  },
  {
   "id": "tech_defense_platform_hull_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "改善结构完整性",
   "en": "Improved Structural Integrity",
   "icon": "assets/symbols/tech_defense_platform_hull_1.svg",
   "cost": 2500,
   "weight": 75,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "防御平台船体值：+10%"
   ],
   "groups": [
    [
     "tech_starbase_3"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_military_station_health",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "强化核心层",
   "en": "Fortified Core Layers",
   "icon": "assets/wiki-icons/04b47722a2c0ad4f.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "防御平台船体值：+10%"
   ],
   "groups": [
    [
     "tech_defense_platform_hull_1"
    ]
   ]
  },
  {
   "id": "tech_repeatable_improved_military_station_damage",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "同步开火模式",
   "en": "Synchronized Firing Patterns",
   "icon": "assets/wiki-icons/4617e0128df21bc8.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "防御平台伤害：+10%"
   ],
   "groups": [
    [
     "tech_defense_platform_hull_1"
    ]
   ]
  },
  {
   "id": "tech_deep_space_citadel",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 3,
   "name": "深空擎天堡",
   "en": "Deep Space Citadel",
   "icon": "assets/symbols/tech_deep_space_citadel.svg",
   "cost": 6000,
   "weight": 50,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "恒星系深空擎天堡容量：+1",
    "解锁巨型结构：深空擎天堡"
   ],
   "groups": [
    [
     "tech_starbase_3"
    ]
   ]
  },
  {
   "id": "tech_orbital_ring_tier_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "星环基地",
   "en": "Orbital Rings",
   "icon": "assets/wiki-icons/cd7af4810f6dd156.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "空间站容量：+3",
    "解锁巨型结构：星环基地"
   ],
   "groups": [
    [
     "tech_starbase_3"
    ],
    [
     "tech_galactic_administration"
    ],
    [
     "tech_planetary_infrastructure_1"
    ]
   ]
  },
  {
   "id": "tech_starbase_4",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "星堡",
   "en": "Star Fortress",
   "icon": "assets/wiki-icons/a75090e685f2f09f.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁恒星基地升级：星堡"
   ],
   "groups": [
    [
     "tech_starbase_3"
    ]
   ]
  },
  {
   "id": "tech_starbase_5",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "擎天堡",
   "en": "Citadel",
   "icon": "assets/wiki-icons/d1da4dd720edc76c.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁恒星基地升级：擎天堡"
   ],
   "groups": [
    [
     "tech_starbase_4"
    ]
   ]
  },
  {
   "id": "tech_habitat_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "轨道居住站",
   "en": "Orbital Habitats",
   "icon": "assets/wiki-icons/9ef25619d897b207.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁巨型结构：居住站中心复合体",
    "解锁建筑：居住站行政中心"
   ],
   "groups": [
    [
     "tech_starbase_3"
    ]
   ]
  },
  {
   "id": "tech_habitat_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "居住站扩建",
   "en": "Habitat Expansion",
   "icon": "assets/symbols/tech_habitat_2.svg",
   "cost": 10000,
   "weight": 35,
   "rare": true,
   "desc": [
    "居住站最大区划数：+1",
    "解锁建筑：居住站控制中心"
   ],
   "groups": [
    [
     "tech_habitat_1"
    ],
    [
     "tech_starbase_4"
    ]
   ]
  },
  {
   "id": "tech_habitat_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "高级太空居住站",
   "en": "Advanced Space Habitation",
   "icon": "assets/symbols/tech_habitat_3.svg",
   "cost": 20000,
   "weight": 35,
   "rare": true,
   "desc": [
    "居住站最大区划数：+1",
    "解锁建筑：居住站系统中控"
   ],
   "groups": [
    [
     "tech_habitat_2"
    ],
    [
     "tech_starbase_5"
    ]
   ]
  },
  {
   "id": "tech_corvettes",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 0,
   "name": "护卫舰",
   "en": "Corvettes",
   "icon": "assets/wiki-icons/3427f458d135e615.png",
   "cost": 500,
   "weight": 0,
   "factor": 1000,
   "start": true,
   "desc": [
    "解锁舰船类型：护卫舰"
   ],
   "groups": [
    [
     "tech_starbase_2"
    ]
   ]
  },
  {
   "id": "tech_torpedoes_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 1,
   "name": "太空鱼雷",
   "en": "Space Torpedoes",
   "icon": "assets/wiki-icons/fd013cbb8f085d30.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "解锁部件：神经芯片（围攻）、先进神经芯片（围攻）、智性神经芯片（围攻）、自律神经芯片（围攻）、预知接口（围攻）、太空鱼雷、生物鱼雷、作战电脑（攻城）、先进作战电脑（攻城）、智慧作战电脑（攻城）、自律舰船智能（攻城）、预知接口（攻城）"
   ],
   "groups": [
    [
     "tech_corvettes"
    ]
   ]
  },
  {
   "id": "tech_torpedoes_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 3,
   "name": "装甲鱼雷",
   "en": "Armored Torpedoes",
   "icon": "assets/wiki-icons/ddd00063c229cc7d.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁部件：装甲鱼雷、覆甲生物鱼雷"
   ],
   "groups": [
    [
     "tech_torpedoes_1"
    ]
   ]
  },
  {
   "id": "tech_torpedoes_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "毁灭者鱼雷",
   "en": "Devastator Torpedoes",
   "icon": "assets/wiki-icons/24fd6096cc734029.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：毁灭者鱼雷、毁灭者生物鱼雷"
   ],
   "groups": [
    [
     "tech_torpedoes_2"
    ]
   ]
  },
  {
   "id": "tech_destroyers",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "驱逐舰",
   "en": "Destroyers",
   "icon": "assets/wiki-icons/cc214d8a481f6fc8.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "舰队指挥上限：+20",
    "解锁舰船类型：驱逐舰"
   ],
   "groups": [
    [
     "tech_corvettes"
    ]
   ]
  },
  {
   "id": "tech_destroyer_hull_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "改进驱逐舰船体",
   "en": "Improved Destroyer Hulls",
   "icon": "assets/wiki-icons/f940e89e0c2388a4.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "驱逐舰船体值：+10%",
    "子嗣驱逐舰船体值：+10%"
   ],
   "groups": [
    [
     "tech_destroyers"
    ]
   ]
  },
  {
   "id": "tech_destroyer_hull_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "先进驱逐舰船体",
   "en": "Advanced Destroyer Hulls",
   "icon": "assets/symbols/tech_destroyer_hull_2.svg",
   "cost": 4000,
   "weight": 65,
   "rare": true,
   "desc": [
    "驱逐舰船体值：+10%",
    "子嗣驱逐舰船体值：+10%"
   ],
   "groups": [
    [
     "tech_destroyer_hull_1"
    ]
   ]
  },
  {
   "id": "tech_cruisers",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "巡洋舰",
   "en": "Cruisers",
   "icon": "assets/wiki-icons/3e120504186b8355.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "舰队指挥上限：+40",
    "解锁舰船类型：巡洋舰"
   ],
   "groups": [
    [
     "tech_destroyers"
    ]
   ]
  },
  {
   "id": "tech_battleships",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "战列舰",
   "en": "Battleships",
   "icon": "assets/wiki-icons/e098584f92b113f7.png",
   "cost": 8000,
   "weight": 45,
   "desc": [
    "舰队指挥上限：+60",
    "解锁舰船类型：战列舰"
   ],
   "groups": [
    [
     "tech_cruisers"
    ]
   ]
  },
  {
   "id": "tech_battleship_hull_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "改进战列舰船体",
   "en": "Improved Battleship Hulls",
   "icon": "assets/wiki-icons/607f9765a38bec82.png",
   "cost": 12000,
   "weight": 35,
   "desc": [
    "战列舰船体值：+10%",
    "子嗣战列舰船体值：+10%"
   ],
   "groups": [
    [
     "tech_battleships"
    ]
   ]
  },
  {
   "id": "tech_battleship_hull_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "先进战列舰船体",
   "en": "Advanced Battleship Hulls",
   "icon": "assets/symbols/tech_battleship_hull_2.svg",
   "cost": 16000,
   "weight": 30,
   "rare": true,
   "desc": [
    "战列舰船体值：+10%",
    "子嗣战列舰船体值：+10%"
   ],
   "groups": [
    [
     "tech_battleship_hull_1"
    ]
   ]
  },
  {
   "id": "tech_battleship_build_speed",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "标准化战列舰模板",
   "en": "Standardized Battleship Patterns",
   "icon": "assets/wiki-icons/45dddfc3c934c8b7.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "战列舰建造花费：-5%",
    "战列舰建造速度：+25%",
    "子嗣战列舰建造速度：+25%"
   ],
   "groups": [
    [
     "tech_battleships"
    ]
   ]
  },
  {
   "id": "tech_cruiser_build_speed",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "标准化巡洋舰模板",
   "en": "Standardized Cruiser Patterns",
   "icon": "assets/wiki-icons/cbf2aaa55a88c8f8.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "巡洋舰建造花费：-5%",
    "巡洋舰建造速度：+25%",
    "子嗣巡洋舰建造速度：+25%"
   ],
   "groups": [
    [
     "tech_cruisers"
    ]
   ]
  },
  {
   "id": "tech_cruiser_hull_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "改进巡洋舰船体",
   "en": "Improved Cruiser Hulls",
   "icon": "assets/wiki-icons/d286690beef1b1d6.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "巡洋舰船体值：+10%",
    "子嗣巡洋舰船体值：+10%"
   ],
   "groups": [
    [
     "tech_cruisers"
    ]
   ]
  },
  {
   "id": "tech_cruiser_hull_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "先进巡洋舰船体",
   "en": "Advanced Cruiser Hulls",
   "icon": "assets/symbols/tech_cruiser_hull_2.svg",
   "cost": 8000,
   "weight": 45,
   "rare": true,
   "desc": [
    "巡洋舰船体值：+10%",
    "子嗣巡洋舰船体值：+10%"
   ],
   "groups": [
    [
     "tech_cruiser_hull_1"
    ]
   ]
  },
  {
   "id": "tech_destroyer_build_speed",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "标准化驱逐舰模板",
   "en": "Standardized Destroyer Patterns",
   "icon": "assets/wiki-icons/66b828a4878a14ab.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "驱逐舰建造花费：-5%",
    "驱逐舰建造速度：+25%",
    "子嗣驱逐舰建造速度：+25%"
   ],
   "groups": [
    [
     "tech_destroyers"
    ]
   ]
  },
  {
   "id": "tech_corvette_hull_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 1,
   "name": "改进护卫舰船体",
   "en": "Improved Corvette Hulls",
   "icon": "assets/wiki-icons/0ecc56163344ba4e.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "护卫舰船体值：+10%",
    "雷击舰船体值：+10%",
    "子嗣护卫舰船体值：+10%"
   ],
   "groups": [
    [
     "tech_corvettes"
    ]
   ]
  },
  {
   "id": "tech_corvette_hull_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "先进护卫舰船体",
   "en": "Advanced Corvette Hulls",
   "icon": "assets/symbols/tech_corvette_hull_2.svg",
   "cost": 3000,
   "weight": 70,
   "rare": true,
   "desc": [
    "护卫舰船体值：+10%",
    "雷击舰船体值：+10%",
    "子嗣护卫舰船体值：+10%"
   ],
   "groups": [
    [
     "tech_corvette_hull_1"
    ]
   ]
  },
  {
   "id": "tech_corvette_build_speed",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 1,
   "name": "标准化护卫舰模板",
   "en": "Standardized Corvette Patterns",
   "icon": "assets/wiki-icons/2627ec7971c42899.png",
   "cost": 1250,
   "weight": 95,
   "desc": [
    "护卫舰建造花费：-5%",
    "护卫舰建造速度：+25%",
    "雷击舰建造花费：-5%",
    "雷击舰建造速度：+25%",
    "子嗣护卫舰建造速度：+25%"
   ],
   "groups": [
    [
     "tech_corvettes"
    ]
   ]
  },
  {
   "id": "tech_juggernaut",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "主宰",
   "en": "Juggernaut",
   "icon": "assets/symbols/tech_juggernaut.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "解锁舰船类型：主宰"
   ],
   "groups": [
    [
     "tech_starbase_5",
     "tech_arkship_construction"
    ],
    [
     "tech_battleships",
     "tech_harbinger_growth_2"
    ]
   ]
  },
  {
   "id": "tech_nanite_transmutation",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "纳米变形",
   "en": "Nanite Transmutation",
   "icon": "assets/symbols/tech_nanite_transmutation.svg",
   "cost": 3000,
   "weight": 70,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁建筑：纳米变形器"
   ],
   "groups": []
  },
  {
   "id": "tech_modular_engineering",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "模块化工程",
   "en": "Modular Engineering",
   "icon": "assets/symbols/tech_modular_engineering.svg",
   "cost": 3000,
   "weight": 70,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "空间站建筑花费：-25%",
    "空间站模块花费：-25%"
   ],
   "groups": [
    [
     "tech_starbase_3",
     "tech_waystation_2"
    ]
   ]
  },
  {
   "id": "tech_space_defense_station_improvement",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "工兵部队",
   "en": "Corps of Engineers",
   "icon": "assets/symbols/tech_space_defense_station_improvement.svg",
   "cost": 6000,
   "weight": 50,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "空间站升级费用：-15%",
    "空间站升级速度：+25%"
   ],
   "groups": [
    [
     "tech_modular_engineering"
    ],
    [
     "tech_starbase_4"
    ]
   ]
  },
  {
   "id": "tech_assembly_pattern",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "装配模式",
   "en": "Assembly Patterns",
   "icon": "assets/wiki-icons/88e0005035c8a5ae.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "基础设施建造速度：+25%",
    "解锁建筑：自动化建筑及其技工、矿工、农夫类型"
   ],
   "groups": []
  },
  {
   "id": "tech_construction_templates",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "建造模板",
   "en": "Construction Templates",
   "icon": "assets/symbols/tech_construction_templates.svg",
   "cost": 10000,
   "weight": 40,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "基础设施建造速度：+50%",
    "资源仓库容量：+5000",
    "解锁建筑：优化建筑及其技工、矿工、农夫类型"
   ],
   "groups": [
    [
     "tech_assembly_pattern"
    ]
   ]
  },
  {
   "id": "tech_repeatable_reduced_building_time",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "组装算法",
   "en": "Assembly Algorithms",
   "icon": "assets/wiki-icons/8d7f2b6f07bb34eb.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": 5,
   "desc": [
    "基础设施建造速度：+10%"
   ],
   "groups": [
    [
     "tech_construction_templates"
    ]
   ]
  },
  {
   "id": "tech_fe_mine_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "量子钻穿工厂",
   "en": "Quantum Drilling Plant",
   "icon": "assets/symbols/tech_fe_mine_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：量子钻穿工厂"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_mine_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "量子钻穿中心",
   "en": "Quantum Drilling Hub",
   "icon": "assets/symbols/tech_fe_mine_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：量子钻穿中心"
   ],
   "groups": [
    [
     "tech_fe_mine_1"
    ]
   ]
  },
  {
   "id": "tech_mandibles_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 3,
   "name": "复合咬颚",
   "en": "Composite Mandibles",
   "icon": "assets/wiki-icons/459544a97c3f4674.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁部件：复合咬颚"
   ],
   "groups": [
    [
     "tech_maulers"
    ]
   ]
  },
  {
   "id": "tech_mandibles_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 4,
   "name": "晶体咬颚",
   "en": "Crystalline Mandibles",
   "icon": "assets/wiki-icons/37d1c9f9740d15db.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：晶体咬颚"
   ],
   "groups": [
    [
     "tech_mandibles_2"
    ]
   ]
  },
  {
   "id": "tech_identity_fusion",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "人格融合",
   "en": "Identity Fusion",
   "icon": "assets/wiki-icons/b8e5726dec2149c7.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁政策：合成人格—人格融合"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_forge_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "超级铸造厂",
   "en": "Hyper-Forge",
   "icon": "assets/symbols/tech_fe_forge_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：超级铸造厂"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_forge_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "纳米熔炉",
   "en": "Auto-Forge",
   "icon": "assets/symbols/tech_fe_forge_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：纳米熔炉"
   ],
   "groups": [
    [
     "tech_fe_forge_1"
    ]
   ]
  },
  {
   "id": "tech_repeatable_weapon_type_explosive_damage",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 5,
   "name": "热力学当量控制",
   "en": "Thermodynamic Yield Control",
   "icon": "assets/wiki-icons/8e347a8c28b8718d.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "爆炸武器伤害：+5%"
   ],
   "groups": [
    [
     "tech_missiles_3",
     "tech_swarmer_missiles_2"
    ]
   ]
  },
  {
   "id": "tech_engineering_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 1,
   "name": "纳米力学",
   "en": "Nanomechanics",
   "icon": "assets/wiki-icons/9adac83667bf0035.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁特化：军事研究综合体、造物复合体",
    "解锁建筑：材料学工坊"
   ],
   "groups": [
    [
     "tech_basic_science_lab_1"
    ]
   ]
  },
  {
   "id": "tech_engineering_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "自连接电路",
   "en": "Self-Connecting Circuitry",
   "icon": "assets/wiki-icons/b3abd2c4a80cf210.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁建筑：应用机械学院"
   ],
   "groups": [
    [
     "tech_engineering_1"
    ]
   ]
  },
  {
   "id": "tech_engineering_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 3,
   "name": "超固体材料",
   "en": "Supersolid Materials",
   "icon": "assets/wiki-icons/47829ec7d845780a.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "解锁建筑：高等工程综合楼"
   ],
   "groups": [
    [
     "tech_engineering_2"
    ]
   ]
  },
  {
   "id": "tech_mass_accelerator_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "兆级加农炮",
   "en": "Mega Cannon",
   "icon": "assets/wiki-icons/f8d46c16b2af2789.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：兆级加农炮、兆级轰炮",
    "解锁恒星基地模块：物质加速器"
   ],
   "groups": [
    [
     "tech_mass_drivers_4"
    ],
    [
     "tech_battleships",
     "tech_stingers"
    ]
   ]
  },
  {
   "id": "tech_mass_accelerator_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "千兆级加农炮",
   "en": "Giga Cannon",
   "icon": "assets/wiki-icons/be1eb7d22e35d7e7.png",
   "cost": 12000,
   "weight": 35,
   "desc": [
    "解锁部件：千兆级加农炮、千兆级轰炮"
   ],
   "groups": [
    [
     "tech_mass_accelerator_1"
    ],
    [
     "tech_mass_drivers_5"
    ]
   ]
  },
  {
   "id": "tech_fe_assembly_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "机器人生产节点",
   "en": "Robot Manufacturing Nexus",
   "icon": "assets/symbols/tech_fe_assembly_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：机器人生产节点"
   ],
   "groups": [
    [
     "tech_robomodding",
     "tech_robomodding_m"
    ]
   ]
  },
  {
   "id": "tech_fe_assembly_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "机器人量子生产中心",
   "en": "Robot Quantum Production Hub",
   "icon": "assets/symbols/tech_fe_assembly_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：机器人量子生产中心"
   ],
   "groups": [
    [
     "tech_fe_assembly_1"
    ]
   ]
  },
  {
   "id": "tech_industrial_storm_protection",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 1,
   "name": "行星风暴抵御",
   "en": "Planetary Storm Negation",
   "icon": "assets/wiki-icons/54118f22f507af61.png",
   "cost": 1000,
   "weight": 100,
   "desc": [
    "宇宙风暴防护科技等级：+1",
    "解锁建筑：风暴救援中心"
   ],
   "groups": []
  },
  {
   "id": "tech_storm_prediction_1",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 1,
   "name": "宇宙天气模型",
   "en": "Cosmic Weather Models",
   "icon": "assets/wiki-icons/3fd5e3c8dea6a0c3.png",
   "cost": 1250,
   "weight": 90,
   "desc": [
    "宇宙风暴位置信息：+1",
    "宇宙风暴移动信息：+1",
    "宇宙风暴预测：在天气预报地图模式中查看风暴的形成与移动。"
   ],
   "groups": [
    [
     "tech_industrial_storm_protection"
    ]
   ]
  },
  {
   "id": "tech_storm_prediction_2",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 3,
   "name": "概率流",
   "en": "Probability Current",
   "icon": "assets/symbols/tech_storm_prediction_2.svg",
   "cost": 5000,
   "weight": 50,
   "rare": true,
   "desc": [
    "宇宙风暴位置信息：+2",
    "宇宙风暴移动信息：+2",
    "宇宙风暴预测：将风暴形成和移动的预测范围提升至最大。"
   ],
   "groups": [
    [
     "tech_storm_prediction_1"
    ]
   ]
  },
  {
   "id": "tech_ship_storm_weapons_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 1,
   "name": "载荷垫料",
   "en": "Payload Padding",
   "icon": "assets/wiki-icons/da6b19815c9007fa.png",
   "cost": 1250,
   "weight": 100,
   "desc": [
    "宇宙风暴对舰船武器的负面影响：-45%"
   ],
   "groups": [
    [
     "tech_storm_prediction_1"
    ]
   ]
  },
  {
   "id": "tech_ship_storm_weapons_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "风暴限制结构",
   "en": "Tempest Cage Architecture",
   "icon": "assets/wiki-icons/9c2b4af568c69b1b.png",
   "cost": 2000,
   "weight": 70,
   "desc": [
    "宇宙风暴对舰船武器的负面影响：-90%"
   ],
   "groups": [
    [
     "tech_ship_storm_weapons_1"
    ]
   ]
  },
  {
   "id": "tech_ship_hull_storm_breaker_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 1,
   "name": "风暴抑制发生器",
   "en": "Storm Dampening Generators",
   "icon": "assets/wiki-icons/0a8fc8ce91e12e1f.png",
   "cost": 1250,
   "weight": 100,
   "desc": [
    "宇宙风暴对舰船防护的负面影响：-45%"
   ],
   "groups": [
    [
     "tech_storm_prediction_1"
    ]
   ]
  },
  {
   "id": "tech_ship_hull_storm_breaker_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "破飚涂层",
   "en": "Storm Breaker Coating",
   "icon": "assets/wiki-icons/10dbdf3ec796ed47.png",
   "cost": 2000,
   "weight": 75,
   "desc": [
    "宇宙风暴对舰船防护的负面影响：-45%（两级合计 -90%）"
   ],
   "groups": [
    [
     "tech_ship_hull_storm_breaker_1"
    ]
   ]
  },
  {
   "id": "tech_storm_manipulation",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "风暴操控",
   "en": "Storm Manipulation",
   "icon": "assets/wiki-icons/9d1a90fb8cae39b0.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁恒星基地建筑：风暴吸引阵列、风暴驱斥阵列",
    "解锁法令：风暴吸引场、风暴驱斥场",
    "解锁建筑：风暴吸引中心、风暴驱斥中心"
   ],
   "groups": [
    [
     "tech_industrial_storm_protection"
    ]
   ]
  },
  {
   "id": "tech_advanced_storm_manipulation",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "先进风暴操控",
   "en": "Advanced Storm Manipulation",
   "icon": "assets/symbols/tech_advanced_storm_manipulation.svg",
   "cost": 4000,
   "weight": 65,
   "rare": true,
   "desc": [
    "解锁特性：维持宇宙风暴",
    "解锁建筑：先进风暴吸引中心、先进风暴驱斥中心"
   ],
   "groups": [
    [
     "tech_storm_manipulation"
    ]
   ]
  },
  {
   "id": "tech_advanced_industrial_storm_protection",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "行星风暴消除",
   "en": "Planetary Storm Nullification",
   "icon": "assets/wiki-icons/a814052f69cb6164.png",
   "cost": 2000,
   "weight": 85,
   "desc": [
    "宇宙风暴防护科技等级：+1",
    "解锁建筑：风暴抑制器",
    "解锁法令：严备协议"
   ],
   "groups": [
    [
     "tech_industrial_storm_protection"
    ]
   ]
  },
  {
   "id": "tech_nomads_mechanized_mining",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 0,
   "name": "战略资源开采",
   "en": "Strategic Extraction",
   "icon": "assets/wiki-icons/15a4da132f22de86.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁特化：采收港",
    "解锁恒星基地模块：加工区"
   ],
   "groups": []
  },
  {
   "id": "tech_repeatable_weapon_type_explosive_fire_rate",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 5,
   "name": "小型预点火装置",
   "en": "Miniaturized Pre-Igniters",
   "icon": "assets/wiki-icons/7a29281fd2be6fa4.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "爆炸武器射速：+5%"
   ],
   "groups": [
    [
     "tech_missiles_3",
     "tech_swarmer_missiles_2"
    ]
   ]
  },
  {
   "id": "tech_mechanized_mining",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 0,
   "name": "机械化开采",
   "en": "Mechanized Mining",
   "icon": "assets/wiki-icons/15a4da132f22de86.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁建筑：地表采石站、工业采矿站"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_affluence_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "富足商埠",
   "en": "Affluence Emporium",
   "icon": "assets/symbols/tech_fe_affluence_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：富足商埠"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_affluence_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "财富中心",
   "en": "Affluence Center",
   "icon": "assets/symbols/tech_fe_affluence_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：财富中心"
   ],
   "groups": [
    [
     "tech_fe_affluence_1"
    ]
   ]
  },
  {
   "id": "tech_swarmer_missiles_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 2,
   "name": "蜂群导弹",
   "en": "Swarmer Missiles",
   "icon": "assets/wiki-icons/79ee7aaf73d78bb4.png",
   "cost": 2500,
   "weight": 75,
   "desc": [
    "解锁部件：生物蜂群导弹、蜂群导弹、孢子发射器",
    "解锁恒星基地模块：蜂群导弹"
   ],
   "groups": [
    [
     "tech_harbingers",
     "tech_stingers",
     "tech_missiles_2"
    ]
   ]
  },
  {
   "id": "tech_swarmer_missiles_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "推进技术",
   "tier": 4,
   "name": "旋风导弹",
   "en": "Whirlwind Missiles",
   "icon": "assets/wiki-icons/365393b7402091a8.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁部件：生物旋风导弹、旋风导弹、刺孢子发射器"
   ],
   "groups": [
    [
     "tech_swarmer_missiles_1"
    ]
   ]
  },
  {
   "id": "tech_identity_initialization",
   "domain": "engineering",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "人格初始化",
   "en": "Identity Initialization",
   "icon": "assets/wiki-icons/1cceedb1379021af.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁政策：合成人格—人格初始化"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_fabricator_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "次元复制机",
   "en": "Dimensional Replicator",
   "icon": "assets/symbols/tech_fe_fabricator_1.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：次元复制机"
   ],
   "groups": []
  },
  {
   "id": "tech_fe_fabricator_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "次元制造机",
   "en": "Dimensional Fabricator",
   "icon": "assets/symbols/tech_fe_fabricator_2.svg",
   "cost": 70000,
   "weight": 20,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：次元制造机"
   ],
   "groups": [
    [
     "tech_fe_fabricator_1"
    ]
   ]
  },
  {
   "id": "tech_solar_panel_network",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 0,
   "name": "轨道能源转化技术",
   "en": "Orbital Energy Conversion",
   "icon": "assets/wiki-icons/a06b7de4d33c4f56.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁恒星基地模块：太阳能电池板、太阳能阵列"
   ],
   "groups": [
    [
     "tech_starbase_2"
    ]
   ]
  },
  {
   "id": "tech_starbase_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 0,
   "name": "恒星基地建设",
   "en": "Starbase Construction",
   "icon": "assets/wiki-icons/1fd594a1106d0e59.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁恒星基地：哨站"
   ],
   "groups": [
    [
     "tech_space_construction"
    ]
   ]
  },
  {
   "id": "tech_space_defense_station_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 0,
   "name": "深空防御",
   "en": "Deep Space Defenses",
   "icon": "assets/wiki-icons/9d9e097f5a4cbdb3.png",
   "cost": 0,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁舰船：防御平台"
   ],
   "groups": [
    [
     "tech_starbase_1"
    ]
   ]
  },
  {
   "id": "tech_assault_armies",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 0,
   "name": "星际远征军",
   "en": "Interplanetary Expeditionary Forces",
   "icon": "assets/wiki-icons/a12e59576b1e12bd.png",
   "cost": 1000,
   "weight": 0,
   "start": true,
   "desc": [
    "解锁陆军：进攻部队、前智慧兽群、猎杀者部队、不死军、战斗智能人军、不死巨兽军团"
   ],
   "groups": [
    [
     "tech_planetary_defenses"
    ]
   ]
  },
  {
   "id": "tech_titans",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "泰坦",
   "en": "Titans",
   "icon": "assets/wiki-icons/545634cd5ed46295.png",
   "cost": 16000,
   "weight": 30,
   "desc": [
    "舰队指挥上限：+80",
    "解锁舰船类型：泰坦",
    "解锁空间站：离子加农炮台",
    "解锁恒星基地建筑：主力舰组装厂",
    "解锁部件：炼狱射线、离子加农炮"
   ],
   "groups": [
    [
     "tech_battleships",
     "tech_stinger_growth_2"
    ]
   ]
  },
  {
   "id": "tech_titan_hull_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "改进泰坦船体",
   "en": "Improved Titan Hulls",
   "icon": "assets/symbols/tech_titan_hull_1.svg",
   "cost": 20000,
   "weight": 25,
   "rare": true,
   "desc": [
    "泰坦船体值：+10%"
   ],
   "groups": [
    [
     "tech_titans"
    ]
   ]
  },
  {
   "id": "tech_titan_hull_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "先进泰坦船体",
   "en": "Advanced Titan Hulls",
   "icon": "assets/symbols/tech_titan_hull_2.svg",
   "cost": 24000,
   "weight": 20,
   "rare": true,
   "desc": [
    "泰坦船体值：+10%"
   ],
   "groups": [
    [
     "tech_titan_hull_1"
    ]
   ]
  },
  {
   "id": "tech_colossus",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "巨像",
   "en": "Colossi",
   "icon": "assets/symbols/tech_colossus.svg",
   "cost": 24000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁舰船类型：巨像"
   ],
   "groups": [
    [
     "tech_titans"
    ]
   ]
  },
  {
   "id": "tech_pk_neutron",
   "domain": "physics",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "中子灭杀",
   "en": "Neutron Sweeping",
   "icon": "assets/symbols/tech_pk_neutron.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：中子灭杀"
   ],
   "groups": [
    [
     "tech_colossus"
    ]
   ]
  },
  {
   "id": "tech_pk_shielder",
   "domain": "physics",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "安乐天使",
   "en": "Global Pacification",
   "icon": "assets/symbols/tech_pk_shielder.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：安乐天使"
   ],
   "groups": [
    [
     "tech_colossus"
    ]
   ]
  },
  {
   "id": "tech_pk_godray",
   "domain": "society",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "神圣激素",
   "en": "Divine Stimulus",
   "icon": "assets/symbols/tech_pk_godray.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：天神裁决"
   ],
   "groups": [
    [
     "tech_colossus"
    ]
   ]
  },
  {
   "id": "tech_pk_smelter",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "行星炼炉",
   "en": "Planet Smelting",
   "icon": "assets/symbols/tech_pk_smelter.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：行星熔炉"
   ],
   "groups": [
    [
     "tech_colossus"
    ]
   ]
  },
  {
   "id": "tech_pk_cracker",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "地爆天星",
   "en": "Core Cracking",
   "icon": "assets/symbols/tech_pk_cracker.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：地爆天星"
   ],
   "groups": [
    [
     "tech_colossus"
    ]
   ]
  },
  {
   "id": "tech_pk_nanobots",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "大气纳米机器人散布",
   "en": "Atmospheric Nanobot Dispersal",
   "icon": "assets/symbols/tech_pk_nanobots.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.5,
   "rare": true,
   "desc": [
    "解锁部件：纳米灾疫"
   ],
   "groups": [
    [
     "tech_colossus"
    ]
   ]
  },
  {
   "id": "tech_repeatable_lcluster_clue",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "L-星门线索",
   "en": "L-Gate Insight",
   "icon": "assets/symbols/tech_repeatable_lcluster_clue.svg",
   "cost": 2000,
   "weight": 70,
   "rare": true,
   "danger": true,
   "levels": -1,
   "desc": [
    "L-星门线索获得：+1"
   ],
   "groups": []
  },
  {
   "id": "tech_arkship_construction",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "方舟建造",
   "en": "Arkship Construction",
   "icon": "assets/wiki-icons/f8a61f671193b190.png",
   "cost": 4000,
   "weight": 65,
   "factor": 1000,
   "desc": [
    "解锁功能：方舟建造"
   ],
   "groups": [
    [
     "tech_destroyers",
     "tech_weavers"
    ]
   ]
  },
  {
   "id": "tech_arkship_tier_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "方舟工程",
   "en": "Arkship Engineering",
   "icon": "assets/wiki-icons/d6bdc8f70e8e95e2.png",
   "cost": 5000,
   "weight": 60,
   "desc": [
    "解锁方舟升级：方舟工程"
   ],
   "groups": [
    [
     "tech_arkship_construction"
    ],
    [
     "tech_cruisers",
     "tech_harbingers"
    ]
   ]
  },
  {
   "id": "tech_arkship_tier_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "精通方舟",
   "en": "Arkship Mastery",
   "icon": "assets/wiki-icons/a2314bb4c8599352.png",
   "cost": 10000,
   "weight": 40,
   "desc": [
    "解锁方舟升级：精通方舟",
    "解锁恒星基地模块：毁灭者挂载、主力舰船坞"
   ],
   "groups": [
    [
     "tech_arkship_tier_2"
    ],
    [
     "tech_stingers",
     "tech_battleships"
    ]
   ]
  },
  {
   "id": "tech_strike_craft_1",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 1,
   "name": "航母作战",
   "en": "Carrier Operations",
   "icon": "assets/wiki-icons/80d52d828d15f9a3.png",
   "cost": 1500,
   "weight": 90,
   "desc": [
    "解锁部件：初级战斗机中队、基础舰载机、增强鞭毛",
    "解锁特化：飞行甲板",
    "解锁恒星基地模块：机库、行星防御机库"
   ],
   "groups": [
    [
     "tech_starbase_2"
    ]
   ]
  },
  {
   "id": "tech_strike_craft_2",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "改良型舰载机",
   "en": "Improved Strike Craft",
   "icon": "assets/wiki-icons/ac23166f7513a55d.png",
   "cost": 3000,
   "weight": 70,
   "desc": [
    "解锁部件：改良型战斗机中队、改良型舰载机、义体鞭毛"
   ],
   "groups": [
    [
     "tech_strike_craft_1"
    ]
   ]
  },
  {
   "id": "tech_strike_craft_3",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "先进型舰载机",
   "en": "Advanced Strike Craft",
   "icon": "assets/wiki-icons/4e570cb1eb956e53.png",
   "cost": 6000,
   "weight": 50,
   "desc": [
    "解锁部件：先进型战斗机中队、先进型舰载机、超级鞭毛"
   ],
   "groups": [
    [
     "tech_strike_craft_2"
    ]
   ]
  },
  {
   "id": "tech_repeatable_weapon_type_strike_craft_fire_damage",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "突触拦截器",
   "en": "Synapse Interceptors",
   "icon": "assets/wiki-icons/6eed58bb31bf545b.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "舰载机伤害：+10%"
   ],
   "groups": [
    [
     "tech_strike_craft_3"
    ]
   ]
  },
  {
   "id": "tech_repeatable_weapon_type_strike_craft_fire_rate",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "迭代式飞行员培训",
   "en": "Iterative Pilot Training",
   "icon": "assets/wiki-icons/3b65d4b59289ab43.png",
   "cost": 50000,
   "weight": 15,
   "factor": 0.5,
   "levels": -1,
   "desc": [
    "舰载机射速：+10%"
   ],
   "groups": [
    [
     "tech_strike_craft_3"
    ]
   ]
  },
  {
   "id": "tech_military_arkship",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 3,
   "name": "军事方舟",
   "en": "Military Arkships",
   "icon": "assets/wiki-icons/1c150f9d3042aa15.png",
   "cost": 4000,
   "weight": 65,
   "desc": [
    "解锁方舟舰规划类型：军事"
   ],
   "groups": [
    [
     "tech_arkship_construction"
    ],
    [
     "tech_destroyers",
     "tech_mauler_growth_2"
    ]
   ]
  },
  {
   "id": "tech_mega_engineering",
   "domain": "engineering",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "巨型结构工程",
   "en": "Mega-Engineering",
   "icon": "assets/symbols/tech_mega_engineering.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "资源储存上限：+20000",
    "电弧熔炉上限：+2",
    "戴森云上限：+2",
    "空间站容量：+3",
    "解锁特性：巨型结构复原"
   ],
   "groups": [
    [
     "tech_starbase_5",
     "tech_arkship_tier_3"
    ],
    [
     "tech_zero_point_power"
    ],
    [
     "tech_battleships",
     "tech_stingers"
    ]
   ]
  },
  {
   "id": "tech_science_nexus",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "科学枢纽",
   "en": "Science Nexus",
   "icon": "assets/symbols/tech_science_nexus.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "解锁巨型结构：科学枢纽基址、科学枢纽中心、科学枢纽研发辅翼、科学枢纽、葛洛亦克枢纽"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_sentry_array",
   "domain": "physics",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "哨兵阵列",
   "en": "Sentry Array",
   "icon": "assets/symbols/tech_sentry_array.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "解锁巨型结构：哨兵阵列基址、哨兵中心、哨兵尖顶、哨兵天线、哨兵阵列"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_strategic_coordination",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "战略指挥中心",
   "en": "Strategic Coordination Center",
   "icon": "assets/symbols/tech_strategic_coordination.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "解锁巨型结构：战略指挥中心",
    "建造阶段：基址、外结构、通讯、战略指挥中心"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_mega_shipyard",
   "domain": "society",
   "area": "society",
   "category": "军事理论",
   "tier": 5,
   "name": "巨型船坞",
   "en": "Mega Shipyard",
   "icon": "assets/symbols/tech_mega_shipyard.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "解锁巨型结构：巨型船坞基址、巨型船坞框架、巨型船坞核心、巨型船坞"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_interstellar_assembly",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "星际集会",
   "en": "Interstellar Assembly",
   "icon": "assets/symbols/tech_interstellar_assembly.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "解锁巨型结构：星际集会",
    "建造阶段：基址、基座、领事环、会议广场模块、星际集会"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_mega_art",
   "domain": "society",
   "area": "society",
   "category": "治国术",
   "tier": 5,
   "name": "巨型艺术设施",
   "en": "Mega Art Installation",
   "icon": "assets/symbols/tech_mega_art.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0.25,
   "rare": true,
   "desc": [
    "解锁巨型结构：巨型艺术设施",
    "建造阶段：基址、初始、成品、巨型艺术设施、完工",
    "达到「完工」阶段后，同一星系内无法再建其他巨型结构。"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "null_void_beam",
   "domain": "events",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "太虚光束",
   "en": "Null Void Beam",
   "icon": "assets/symbols/null_void_beam.svg",
   "cost": 1250,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：小型太虚光束、中型太虚光束、大型太虚光束、太虚虹吸"
   ],
   "groups": []
  },
  {
   "id": "tech_akx_worm_1",
   "domain": "events",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "熵递归",
   "en": "Entropic Recursion",
   "icon": "assets/symbols/tech_akx_worm_1.svg",
   "cost": 4000,
   "weight": 60,
   "rare": true,
   "desc": [
    "未来一瞥：欧米伽理论"
   ],
   "groups": []
  },
  {
   "id": "tech_akx_worm_2",
   "domain": "events",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "学说：奇异循环",
   "en": "Doctrine: Strange Loop",
   "icon": "assets/symbols/tech_akx_worm_2.svg",
   "cost": 4000,
   "weight": 60,
   "rare": true,
   "desc": [
    "未来一瞥：欧米伽理论"
   ],
   "groups": []
  },
  {
   "id": "tech_akx_worm_3",
   "domain": "events",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "欧米伽理论",
   "en": "Omega Theory",
   "icon": "assets/symbols/tech_akx_worm_3.svg",
   "cost": 10000,
   "weight": 60,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁建筑：欧米伽同调装置"
   ],
   "groups": [
    [
     "tech_akx_worm_2"
    ],
    [
     "tech_akx_worm_1"
    ]
   ]
  },
  {
   "id": "tech_alien_topography",
   "domain": "events",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "外星地形学",
   "en": "Alien Topography",
   "icon": "assets/wiki-icons/6743a9ffcedbb780.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.5",
    "最大区划数（仅限非人工星球）：+1"
   ],
   "groups": []
  },
  {
   "id": "tech_alloy_fossilization",
   "domain": "events",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "合金化石化",
   "en": "Alloy Fossilization",
   "icon": "assets/wiki-icons/25e1badbf9bcf0a5.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "解锁建筑：生物熔炉"
   ],
   "groups": []
  },
  {
   "id": "tech_amoeba_strike_craft_1",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "鞭毛武器化",
   "en": "Flagella Weaponization",
   "icon": "assets/wiki-icons/f7a792b57a359c66.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "解锁部件：变形虫鞭毛、鞭毛游群",
    "解锁恒星基地模块：变形虫鞭毛机库"
   ],
   "groups": []
  },
  {
   "id": "tech_asteroidal_carapace",
   "domain": "events",
   "area": "engineering",
   "category": "材料学",
   "tier": 3,
   "name": "小行星甲壳",
   "en": "Asteroidal Carapace",
   "icon": "assets/wiki-icons/562c6787473c6368.png",
   "cost": 0,
   "weight": 0,
   "desc": [
    "解锁部件：小行星甲壳"
   ],
   "groups": []
  },
  {
   "id": "tech_atmospheric_orbital_mechanics",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "大气轨道力学",
   "en": "Atmospheric Orbital Mechanics",
   "icon": "assets/wiki-icons/bafe897615b3aea6.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.25",
    "开采站产出的资源：+5%",
    "研究站产出的资源：+5%",
    "空间站维护费：-50%"
   ],
   "groups": []
  },
  {
   "id": "tech_aura_intensification",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 4,
   "name": "灵能光环增强",
   "en": "Psionic Aura Intensification",
   "icon": "assets/symbols/tech_aura_intensification.svg",
   "cost": 8000,
   "weight": 0,
   "rare": true,
   "desc": [
    "灵潜时的成功率：+20%",
    "解锁特性：灵能光环散播、灵能光环增长"
   ],
   "groups": [
    [
     "tech_psionic_aura"
    ]
   ]
  },
  {
   "id": "tech_aura_resonation",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 3,
   "name": "光环共鸣",
   "en": "Aura Resonation",
   "icon": "assets/symbols/tech_aura_resonation.svg",
   "cost": 4000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：灵能投射器",
    "解锁恒星基地模块：灵能投射器"
   ],
   "groups": [
    [
     "tech_psionic_aura"
    ]
   ]
  },
  {
   "id": "tech_boarding_cables",
   "domain": "events",
   "area": "engineering",
   "category": "推进技术",
   "tier": 1,
   "name": "跳帮缆索",
   "en": "Boarding Cables",
   "icon": "assets/wiki-icons/d9388f29ec77a7b8.png",
   "cost": 4000,
   "weight": 0,
   "desc": [
    "解锁部件：跳帮缆索"
   ],
   "groups": []
  },
  {
   "id": "tech_btc_1",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "星爆器",
   "en": "Star Cracker",
   "icon": "assets/symbols/tech_btc_1.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：星爆器"
   ],
   "groups": []
  },
  {
   "id": "tech_cloaking_psi",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "灵能相位场发生器",
   "en": "Psi-Phase Field Generator",
   "icon": "assets/symbols/tech_cloaking_psi.svg",
   "cost": 24000,
   "weight": 25,
   "rare": true,
   "desc": [
    "解锁部件：灵能相位场发生器"
   ],
   "groups": [
    [
     "tech_psi_jump_drive_1"
    ]
   ]
  },
  {
   "id": "tech_combat_computers_bio_integration",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "战斗计算机生物整合",
   "en": "Combat Computer Bio-integration",
   "icon": "assets/wiki-icons/7e36eb2cba0ea694.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "解锁功能：太空兽群战斗计算机升级"
   ],
   "groups": [
    [
     "tech_controlled_mutations"
    ]
   ]
  },
  {
   "id": "tech_compact_living",
   "domain": "events",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "蜗居",
   "en": "Compact Living",
   "icon": "assets/wiki-icons/45d150f4db42007d.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.5",
    "帝国规模效果：-5%"
   ],
   "groups": []
  },
  {
   "id": "tech_containment_vessel",
   "domain": "events",
   "area": "physics",
   "category": "力场操控",
   "tier": 3,
   "name": "策展人收容协议",
   "en": "Curator Containment Protocols",
   "icon": "assets/symbols/tech_containment_vessel.svg",
   "cost": 4000,
   "weight": 0,
   "rare": true,
   "desc": [
    "兽群捕获数量：+100%",
    "兽群捕获率：+10%",
    "解锁部件：策展人收容协议"
   ],
   "groups": [
    [
     "tech_gravity_wells"
    ]
   ]
  },
  {
   "id": "tech_cosmogenesis_FE_titan",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "悖论泰坦舰",
   "en": "Paradox Titan",
   "icon": "assets/symbols/tech_cosmogenesis_FE_titan.svg",
   "cost": 70000,
   "weight": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁舰船类型：悖论泰坦舰"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_battlecruiser",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "神秘战巡舰",
   "en": "Enigma Battlecruiser",
   "icon": "assets/symbols/tech_cosmogenesis_battlecruiser.svg",
   "cost": 70000,
   "weight": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁舰船类型：神秘战巡舰"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_crisis_1",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "指数学习理论",
   "en": "Exponential Learning Theory",
   "icon": "assets/symbols/tech_cosmogenesis_crisis_1.svg",
   "cost": 10000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁宇宙创生天灾等级2"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_crisis_2",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "重力笔刷",
   "en": "Gravitic Brush",
   "icon": "assets/symbols/tech_cosmogenesis_crisis_2.svg",
   "cost": 50000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁宇宙创生天灾等级3"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_crisis_3",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "无限理论课题",
   "en": "Theoretical Infinity Thesis",
   "icon": "assets/symbols/tech_cosmogenesis_crisis_3.svg",
   "cost": 100000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁宇宙创生天灾等级4"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_crisis_4",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "现实法则",
   "en": "The Rules of Reality",
   "icon": "assets/symbols/tech_cosmogenesis_crisis_4.svg",
   "cost": 200000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁宇宙创生天灾等级5"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_crisis_5",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "新生宇宙",
   "en": "Nascent Universes",
   "icon": "assets/symbols/tech_cosmogenesis_crisis_5.svg",
   "cost": 300000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁巨型结构：视界刺针",
    "视界刺针的两项舰队行动可分别接载殖民地人口和潜入黑洞。"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_escort",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "密语护航舰",
   "en": "Riddle Escort",
   "icon": "assets/symbols/tech_cosmogenesis_escort.svg",
   "cost": 70000,
   "weight": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁舰船类型：密语护航舰"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_harbinger",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "迷宫孵后",
   "en": "Maze Harbinger",
   "icon": "assets/symbols/tech_cosmogenesis_harbinger.svg",
   "cost": 70000,
   "weight": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁舰船类型：迷宫孵后"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_mauler",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "密文颚蚁",
   "en": "Cipher Mauler",
   "icon": "assets/symbols/tech_cosmogenesis_mauler.svg",
   "cost": 70000,
   "weight": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁舰船类型：密文颚蚁"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_stinger",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "神秘刺蜂",
   "en": "Cryptic Stinger",
   "icon": "assets/symbols/tech_cosmogenesis_stinger.svg",
   "cost": 70000,
   "weight": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁舰船类型：神秘刺蜂"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_weaver",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "困境织蛛",
   "en": "Quandary Weaver",
   "icon": "assets/symbols/tech_cosmogenesis_weaver.svg",
   "cost": 70000,
   "weight": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁舰船类型：困境织蛛"
   ],
   "groups": []
  },
  {
   "id": "tech_cosmogenesis_world",
   "domain": "events",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "可缩放储备池计算",
   "en": "Scalable Reservoir Computing",
   "icon": "assets/symbols/tech_cosmogenesis_world.svg",
   "cost": 16000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁巨型结构：突触凝练机"
   ],
   "groups": []
  },
  {
   "id": "tech_covenant_composer",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "织缕刻印",
   "en": "Mark of the Composer",
   "icon": "assets/symbols/tech_covenant_composer.svg",
   "cost": 60000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：织缕庇佑、织缕刻印"
   ],
   "groups": [
    [
     "tech_psionic_theory"
    ]
   ]
  },
  {
   "id": "tech_covenant_cradle",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "月窠刻印",
   "en": "Mark of the Cradle",
   "icon": "assets/symbols/tech_covenant_cradle.svg",
   "cost": 60000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：月窠赐福、月窠刻印"
   ],
   "groups": [
    [
     "tech_psionic_theory"
    ]
   ]
  },
  {
   "id": "tech_covenant_eater",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "喰煞刻印",
   "en": "Mark of the Eater",
   "icon": "assets/symbols/tech_covenant_eater.svg",
   "cost": 60000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：喰煞庇佑、喰煞刻印"
   ],
   "groups": [
    [
     "tech_psionic_theory"
    ]
   ]
  },
  {
   "id": "tech_covenant_instrument",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "器具刻印",
   "en": "Mark of the Instrument",
   "icon": "assets/symbols/tech_covenant_instrument.svg",
   "cost": 60000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：器具庇佑、器具刻印"
   ],
   "groups": [
    [
     "tech_psionic_theory"
    ]
   ]
  },
  {
   "id": "tech_covenant_whisperers",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "低语刻印",
   "en": "Mark of the Whisperers",
   "icon": "assets/symbols/tech_covenant_whisperers.svg",
   "cost": 60000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：低语庇佑、低语刻印"
   ],
   "groups": [
    [
     "tech_psionic_theory"
    ]
   ]
  },
  {
   "id": "tech_cryovault",
   "domain": "events",
   "area": "society",
   "category": "新世界",
   "tier": 2,
   "name": "冰封星球栖息地",
   "en": "Frozen World Habitats",
   "icon": "assets/wiki-icons/9d5caafac12529dc.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "解锁建筑：冷冻舱"
   ],
   "groups": []
  },
  {
   "id": "tech_crystal_armor_1",
   "domain": "events",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "水晶复合镀层",
   "en": "Crystal-Infused Plating",
   "icon": "assets/wiki-icons/2f94d46e1923d054.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "解锁部件：小型水晶复合镀层、中型水晶复合镀层、大型水晶复合镀层、水晶复合脏器",
    "解锁恒星基地建筑：水晶复合镀层"
   ],
   "groups": []
  },
  {
   "id": "tech_crystal_armor_2",
   "domain": "events",
   "area": "engineering",
   "category": "材料学",
   "tier": 4,
   "name": "水晶锻造镀层",
   "en": "Crystal-Forged Plating",
   "icon": "assets/symbols/tech_crystal_armor_2.svg",
   "cost": 8000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：小型水晶锻造镀层、中型水晶锻造镀层、大型水晶锻造镀层、水晶锻造脏器"
   ],
   "groups": []
  },
  {
   "id": "tech_cultural_envoys",
   "domain": "events",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "文化特使船",
   "en": "Cultural Envoys",
   "icon": "assets/cultural_envoys.svg",
   "cost": 2000,
   "weight": 0,
   "added": true,
   "desc": [
    "解锁文化特使船，可在其他帝国的殖民地轨道上传播思潮。名称随帝国而变化。"
   ],
   "groups": []
  },
  {
   "id": "tech_dragon_armor",
   "domain": "events",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "人造龙鳞装甲",
   "en": "Artificial Dragonscales",
   "icon": "assets/symbols/tech_dragon_armor.svg",
   "cost": 60000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：小型龙鳞甲壳、中型龙鳞甲壳、大型龙鳞甲壳、小型龙鳞装甲、中型龙鳞装甲、大型龙鳞装甲、龙鳞甲壳"
   ],
   "groups": []
  },
  {
   "id": "tech_dyson_sphere",
   "domain": "events",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "戴森球",
   "en": "Dyson Sphere",
   "icon": "assets/symbols/tech_dyson_sphere.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁巨型结构：戴森球",
    "建造阶段：基址、框架、初始、中段、将成、戴森球"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_enhanced_cryosleep_sedatives",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 2,
   "name": "强化冻眠镇静剂",
   "en": "Enhanced Cryosleep Sedatives",
   "icon": "assets/wiki-icons/0f00b038a16809d6.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "有机人口强制迁移花费：-30%"
   ],
   "groups": []
  },
  {
   "id": "tech_enigmatic_decoder",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "神秘解码器",
   "en": "Enigmatic Decoder",
   "icon": "assets/symbols/tech_enigmatic_decoder.svg",
   "cost": 60000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：神秘解码芯片、神秘解码器"
   ],
   "groups": []
  },
  {
   "id": "tech_enigmatic_encoder",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 5,
   "name": "神秘编码器",
   "en": "Enigmatic Encoder",
   "icon": "assets/symbols/tech_enigmatic_encoder.svg",
   "cost": 60000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：神秘编码芯片、神秘编码器"
   ],
   "groups": []
  },
  {
   "id": "tech_extradimensional_weapon_1",
   "domain": "events",
   "area": "physics",
   "category": "粒子物理",
   "tier": 5,
   "name": "高维武器",
   "en": "Extradimensional Weaponry",
   "icon": "assets/symbols/tech_extradimensional_weapon_1.svg",
   "cost": 24000,
   "weight": 0,
   "factor": 10,
   "rare": true,
   "desc": [
    "解锁部件：小型物质分解器、中型物质分解器、大型物质分解器、生物分解器"
   ],
   "groups": []
  },
  {
   "id": "tech_gargantuan_evolution",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "超体进化",
   "en": "Gargantuan Evolution",
   "icon": "assets/symbols/tech_gargantuan_evolution.svg",
   "cost": 4000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "岗位产出的能量币：+5%"
   ],
   "groups": []
  },
  {
   "id": "tech_georadiation_terraforming",
   "domain": "events",
   "area": "society",
   "category": "新世界",
   "tier": 3,
   "name": "地质辐射环境改造",
   "en": "Georadiation Terraforming",
   "icon": "assets/wiki-icons/3105e363320fbdbe.png",
   "cost": 4000,
   "weight": 0,
   "desc": [
    "解锁殖民地决议：毒化星球"
   ],
   "groups": []
  },
  {
   "id": "tech_hyper_drive_bio_integration",
   "domain": "events",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "超光速生物整合",
   "en": "Hyperdrive Bio-integration",
   "icon": "assets/wiki-icons/9f506584fdbc9771.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "解锁功能：太空兽群超空间引擎升级"
   ],
   "groups": [
    [
     "tech_controlled_mutations"
    ]
   ]
  },
  {
   "id": "tech_identity_copy",
   "domain": "events",
   "area": "engineering",
   "category": "工业",
   "tier": 4,
   "name": "复制人格",
   "en": "Identity Copies",
   "icon": "assets/wiki-icons/e749fae2d23c912c.png",
   "cost": 8000,
   "weight": 0,
   "desc": [
    "解锁政策：合成人格—复制人格"
   ],
   "groups": []
  },
  {
   "id": "tech_leviathan_techgenesis",
   "domain": "events",
   "area": "engineering",
   "category": "工业",
   "tier": 5,
   "name": "星神兽科技创生",
   "en": "Leviathan Tech Genesis",
   "icon": "assets/symbols/tech_leviathan_techgenesis.svg",
   "cost": 16000,
   "weight": 30,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁特性：星神兽科技创生"
   ],
   "groups": []
  },
  {
   "id": "tech_lgate_activation",
   "domain": "events",
   "area": "physics",
   "category": "粒子物理",
   "tier": 3,
   "name": "L-星门启动",
   "en": "L-Gate Activation",
   "icon": "assets/symbols/tech_lgate_activation.svg",
   "cost": 6000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁特殊项目：启动L-星门"
   ],
   "groups": []
  },
  {
   "id": "tech_living_test_subjects",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "活体实验对象",
   "en": "Living Test Subjects",
   "icon": "assets/wiki-icons/d1ca1e1d43394d22.png",
   "cost": 1000,
   "weight": 0,
   "desc": [
    "研究花费（社会学）：-5%"
   ],
   "groups": []
  },
  {
   "id": "tech_lost_building_methods",
   "domain": "events",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "失落建筑模式",
   "en": "Lost Building Methods",
   "icon": "assets/wiki-icons/cb011785dded5630.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.25",
    "区划产生的帝国规模：-30%",
    "区划花费：-30%"
   ],
   "groups": []
  },
  {
   "id": "tech_materiality_engine",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 3,
   "name": "物现引擎",
   "en": "Materiality Engine",
   "icon": "assets/symbols/tech_materiality_engine.svg",
   "cost": 16000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁建筑：物现引擎"
   ],
   "groups": []
  },
  {
   "id": "tech_matter_decompressor",
   "domain": "events",
   "area": "physics",
   "category": "力场操控",
   "tier": 5,
   "name": "物质解压器",
   "en": "Matter Decompressor",
   "icon": "assets/symbols/tech_matter_decompressor.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁巨型结构：物质解压器",
    "建造阶段：基址、锚定、透镜、钻孔、物质解压器"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_mining_drone_weapon_1",
   "domain": "events",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "采矿无人机激光",
   "en": "Mining Drone Lasers",
   "icon": "assets/wiki-icons/caee978c9607f60a.png",
   "cost": 2500,
   "weight": 0,
   "desc": [
    "解锁部件：小型采矿光投射器、中型采矿光投射器、小型切割激光、中型切割激光、锐眼激光"
   ],
   "groups": []
  },
  {
   "id": "tech_nanite_autocannon",
   "domain": "events",
   "area": "engineering",
   "category": "推进技术",
   "tier": 5,
   "name": "纳米机关炮",
   "en": "Nanite Autocannon",
   "icon": "assets/symbols/tech_nanite_autocannon.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：小型纳米刚毛炮、中型纳米刚毛炮、大型纳米刚毛炮、纳米机关炮、纳米赋能棘刺炮"
   ],
   "groups": []
  },
  {
   "id": "tech_nanite_flak_batteries",
   "domain": "events",
   "area": "engineering",
   "category": "推进技术",
   "tier": 5,
   "name": "纳米高射炮",
   "en": "Nanite Flak Battery",
   "icon": "assets/symbols/tech_nanite_flak_batteries.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：纳米赋能针刺火炮、纳米高射炮"
   ],
   "groups": []
  },
  {
   "id": "tech_nanite_repair_system",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "纳米修复系统",
   "en": "Nanite Repair System",
   "icon": "assets/symbols/tech_nanite_repair_system.svg",
   "cost": 20000,
   "weight": 25,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：纳米修复系统"
   ],
   "groups": []
  },
  {
   "id": "tech_nanite_repair_system_synth_queen",
   "domain": "events",
   "area": "engineering",
   "category": "材料学",
   "tier": 5,
   "name": "塞塔娜纳米机器人",
   "en": "Cetana's Nanites",
   "icon": "assets/symbols/tech_nanite_repair_system_synth_queen.svg",
   "cost": 24000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：塞塔娜纳米修复系统"
   ],
   "groups": []
  },
  {
   "id": "tech_neuroregeneration",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "神经组织工程",
   "en": "Neural Tissue Engineering",
   "icon": "assets/symbols/tech_neuroregeneration.svg",
   "cost": 10000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "领袖经验获得：+25%",
    "领袖寿命：+10"
   ],
   "groups": []
  },
  {
   "id": "tech_new_numbers",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "新数字",
   "en": "New Numbers",
   "icon": "assets/wiki-icons/e6b55f24aba510e1.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.25",
    "研究速度：+5%"
   ],
   "groups": []
  },
  {
   "id": "tech_orbital_maneuvers",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "先进轨道机动",
   "en": "Advanced Orbital Maneuvers",
   "icon": "assets/wiki-icons/90ff9aba991b11c0.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "亚光速航速：+10%"
   ],
   "groups": []
  },
  {
   "id": "tech_orbital_trash_dispersal",
   "domain": "events",
   "area": "engineering",
   "category": "推进技术",
   "tier": 1,
   "name": "轨道垃圾散布",
   "en": "Orbital Trash Dispersal",
   "icon": "assets/symbols/tech_orbital_trash_dispersal.svg",
   "cost": 4000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：轨道垃圾发射器、轨道碎流散布器"
   ],
   "groups": []
  },
  {
   "id": "tech_ordered_retreat",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "有序撤退",
   "en": "Ordered Retreat",
   "icon": "assets/wiki-icons/8cf4f0698f89e05e.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.25",
    "任务中失踪耗时：-15%"
   ],
   "groups": []
  },
  {
   "id": "tech_predatory_tactics",
   "domain": "events",
   "area": "society",
   "category": "军事理论",
   "tier": 2,
   "name": "掠食策略",
   "en": "Predatory Tactics",
   "icon": "assets/wiki-icons/457424be57f41cc9.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.5",
    "由于隐形造成的亚光速航速下降：-50%"
   ],
   "groups": []
  },
  {
   "id": "tech_prescient_data_modeling",
   "domain": "events",
   "area": "society",
   "category": "治国术",
   "tier": 3,
   "name": "拜金教数据建模",
   "en": "Numistic Data Modeling",
   "icon": "assets/symbols/tech_prescient_data_modeling.svg",
   "cost": 4000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "岗位产出的贸易：+2.5%"
   ],
   "groups": []
  },
  {
   "id": "tech_psi_jump_drive_1",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "灵能跃迁引擎",
   "en": "Psi Jump Drive",
   "icon": "assets/symbols/tech_psi_jump_drive_1.svg",
   "cost": 20000,
   "weight": 0,
   "rare": true,
   "danger": true,
   "desc": [
    "解锁部件：灵能跃迁引擎",
    "解锁特性：跃迁航行",
    "生物舰船部件：灵能跃迁器官"
   ],
   "groups": [
    [
     "tech_precognition_interface"
    ]
   ]
  },
  {
   "id": "tech_psionic_aura",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 3,
   "name": "灵能光环",
   "en": "Psionic Aura",
   "icon": "assets/symbols/tech_psionic_aura.svg",
   "cost": 4000,
   "weight": 0,
   "rare": true,
   "desc": [
    "灵潜时的成功率：+10%",
    "解锁特性：灵能光环"
   ],
   "groups": []
  },
  {
   "id": "tech_psionic_barrier",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 3,
   "name": "灵能屏障",
   "en": "Psionic Barrier",
   "icon": "assets/symbols/tech_psionic_barrier.svg",
   "cost": 4000,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：小型灵能共振组织、中型灵能共振组织、大型灵能共振组织、小型灵能屏障、中型灵能屏障、大型灵能屏障、太虚上皮"
   ],
   "groups": [
    [
     "tech_psionic_theory"
    ]
   ]
  },
  {
   "id": "tech_psionic_bombers",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "灵能轰炸机",
   "en": "Psionic Bombers",
   "icon": "assets/symbols/tech_psionic_bombers.svg",
   "cost": 20000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：灵能轰炸机、灵能工兵",
    "解锁恒星基地模块：灵能轰炸机库"
   ],
   "groups": []
  },
  {
   "id": "tech_psionic_disruptor",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "灵能裂解炮",
   "en": "Psionic Disruptors",
   "icon": "assets/symbols/tech_psionic_disruptor.svg",
   "cost": 20000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：小型灵能裂解炮、中型灵能裂解炮、小型灵能生物裂解炮、中型灵能生物裂解炮、灵能生物裂解炮"
   ],
   "groups": []
  },
  {
   "id": "tech_psionic_lightning",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "灵能雷霆",
   "en": "Psionic Lightning",
   "icon": "assets/symbols/tech_psionic_lightning.svg",
   "cost": 20000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：灵能雷霆、灵能生物闪电",
    "解锁恒星基地模块：灵能雷霆炮阵"
   ],
   "groups": []
  },
  {
   "id": "tech_psionic_shield",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "灵能护盾",
   "en": "Psionic Shields",
   "icon": "assets/symbols/tech_psionic_shield.svg",
   "cost": 24000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：小型泽珞护盾肌体、中型泽珞护盾肌体、大型泽珞护盾肌体、小型灵能护盾、中型灵能护盾、大型灵能护盾、灵能皮肤",
    "解锁恒星基地建筑：灵能护盾"
   ],
   "groups": [
    [
     "tech_psionic_theory"
    ]
   ]
  },
  {
   "id": "tech_pyroclastic_resonation",
   "domain": "events",
   "area": "engineering",
   "category": "工业",
   "tier": 2,
   "name": "熔岩碎屑共振",
   "en": "Pyroclastic Resonation",
   "icon": "assets/wiki-icons/50a925e1e5c8ecf8.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "解锁恒星基地建筑：熔岩碎屑共振器",
    "解锁恒星基地模块：熔岩碎屑共振器"
   ],
   "groups": []
  },
  {
   "id": "tech_regenerative_hull_tissue",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "再生舰体组织",
   "en": "Regenerative Hull Tissue",
   "icon": "assets/symbols/tech_regenerative_hull_tissue.svg",
   "cost": 5000,
   "weight": 60,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁部件：再生舰体组织"
   ],
   "groups": []
  },
  {
   "id": "tech_rift_sphere",
   "domain": "events",
   "area": "physics",
   "category": "力场操控",
   "tier": 2,
   "name": "裂隙探球",
   "en": "Rift Sphere",
   "icon": "assets/symbols/tech_rift_sphere.svg",
   "cost": 5000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁特性：星界裂隙探索"
   ],
   "groups": []
  },
  {
   "id": "tech_ring_world",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 5,
   "name": "环形区段",
   "en": "Ring Segment",
   "icon": "assets/symbols/tech_ring_world.svg",
   "cost": 24000,
   "weight": 20,
   "factor": 0,
   "rare": true,
   "desc": [
    "解锁巨型结构：环形世界基址、环形世界框架、已完成的环形世界区段"
   ],
   "groups": [
    [
     "tech_mega_engineering"
    ]
   ]
  },
  {
   "id": "tech_satisfying_insults",
   "domain": "events",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "令人满意的侮辱技巧",
   "en": "Satisfying Insults",
   "icon": "assets/wiki-icons/92e240d1e3216d83.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.5",
    "外交羞辱效率：+50% 每五年从羞辱另一个帝国获得收益。"
   ],
   "groups": []
  },
  {
   "id": "tech_scourge_missile_1",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "虫灾导弹",
   "en": "Scourge Missiles",
   "icon": "assets/symbols/tech_scourge_missile_1.svg",
   "cost": 24000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：大型虫灾导弹、虫灾导弹",
    "解锁恒星基地模块：虫灾导弹"
   ],
   "groups": []
  },
  {
   "id": "tech_secrets_baol",
   "domain": "events",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "巴奥有机工厂",
   "en": "Baol Organic Plant",
   "icon": "assets/symbols/tech_secrets_baol.svg",
   "cost": 12000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁建筑：巴奥有机工厂"
   ],
   "groups": []
  },
  {
   "id": "tech_secrets_cybrex",
   "domain": "events",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "赛博勒克斯采矿核心",
   "en": "Cybrex Mining Hub",
   "icon": "assets/symbols/tech_secrets_cybrex.svg",
   "cost": 12000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：赛博勒克斯采矿核心",
    "解锁恒星基地模块：赛博勒克斯采矿核心"
   ],
   "groups": []
  },
  {
   "id": "tech_secrets_irassian",
   "domain": "events",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "伊拉斯人海军船坞",
   "en": "Irassian Naval Yards",
   "icon": "assets/symbols/tech_secrets_irassian.svg",
   "cost": 12000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：伊拉斯人海军船坞"
   ],
   "groups": []
  },
  {
   "id": "tech_secrets_league",
   "domain": "events",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "第一联盟归档办公室",
   "en": "First League Filing Offices",
   "icon": "assets/symbols/tech_secrets_league.svg",
   "cost": 12000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁建筑：第一联盟归档办公室"
   ],
   "groups": []
  },
  {
   "id": "tech_secrets_vultaum",
   "domain": "events",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "沃陶姆现实计算机",
   "en": "Vultaum Reality Computer",
   "icon": "assets/symbols/tech_secrets_vultaum.svg",
   "cost": 12000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁建筑：沃陶姆现实计算机"
   ],
   "groups": []
  },
  {
   "id": "tech_secrets_yuht",
   "domain": "events",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "尤特天文干涉仪",
   "en": "Yuht Astronomical Interferometer",
   "icon": "assets/symbols/tech_secrets_yuht.svg",
   "cost": 12000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：尤特天文干涉仪",
    "解锁恒星基地模块：尤特天文干涉仪"
   ],
   "groups": []
  },
  {
   "id": "tech_secrets_zroni",
   "domain": "events",
   "area": "society",
   "category": "考古学",
   "tier": 4,
   "name": "泽珞风暴投射器",
   "en": "Zroni Storm Caster",
   "icon": "assets/symbols/tech_secrets_zroni.svg",
   "cost": 12000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁恒星基地建筑：泽珞风暴投射器",
    "解锁恒星基地模块：泽珞风暴投射器"
   ],
   "groups": []
  },
  {
   "id": "tech_sensors_bio_integration",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "传感器生物整合",
   "en": "Sensor Bio-integration",
   "icon": "assets/wiki-icons/de7e1a25d146572e.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "解锁功能：太空兽群传感器升级"
   ],
   "groups": [
    [
     "tech_controlled_mutations"
    ]
   ]
  },
  {
   "id": "tech_space_cloud_weapon_1",
   "domain": "events",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "雷云导线",
   "en": "Cloud Lightning Conduits",
   "icon": "assets/symbols/tech_space_cloud_weapon_1.svg",
   "cost": 3000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：天云闪电、雷霆吹息"
   ],
   "groups": []
  },
  {
   "id": "tech_space_whale_weapon_1",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 1,
   "name": "频率调谐",
   "en": "Frequency Tuning",
   "icon": "assets/wiki-icons/5c341cafd8b9c4c3.png",
   "cost": 1500,
   "weight": 0,
   "desc": [
    "解锁部件：能量虹吸器、能量虹吸"
   ],
   "groups": []
  },
  {
   "id": "tech_strike_craft_skrand",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 4,
   "name": "斯卡拉维德舰载机",
   "en": "Skravird Strike Craft",
   "icon": "assets/symbols/tech_strike_craft_skrand.svg",
   "cost": 12000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：斯卡拉维德舰载机、战帅鞭毛"
   ],
   "groups": []
  },
  {
   "id": "tech_supreme_alloy",
   "domain": "events",
   "area": "engineering",
   "category": "材料学",
   "tier": 2,
   "name": "终极合金",
   "en": "Supreme Alloy",
   "icon": "assets/wiki-icons/a0c3a79ce8b1efb2.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.25",
    "每 100 名冶金师的合金产出：+0.25"
   ],
   "groups": []
  },
  {
   "id": "tech_swarm_strike_craft_1",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 5,
   "name": "虫群产卵池",
   "en": "Swarm Spawning Pools",
   "icon": "assets/symbols/tech_swarm_strike_craft_1.svg",
   "cost": 24000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：虫群舰载机、浩劫虫群",
    "解锁恒星基地模块：虫群舰载机机库"
   ],
   "groups": []
  },
  {
   "id": "tech_temple_of_transportation",
   "domain": "events",
   "area": "engineering",
   "category": "宇航技术",
   "tier": 2,
   "name": "交通神殿",
   "en": "Temple of Transportation",
   "icon": "assets/wiki-icons/b4b66751f4427a3e.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.25",
    "每月由超空间中继器产生的凝聚力：+1"
   ],
   "groups": []
  },
  {
   "id": "tech_thrusters_bio_integration",
   "domain": "events",
   "area": "engineering",
   "category": "推进技术",
   "tier": 2,
   "name": "推进器生物整合",
   "en": "Thruster Bio-integration",
   "icon": "assets/wiki-icons/50bb2725e289c260.png",
   "cost": 2000,
   "weight": 0,
   "desc": [
    "解锁功能：太空兽群推进器升级"
   ],
   "groups": [
    [
     "tech_controlled_mutations"
    ]
   ]
  },
  {
   "id": "tech_trinary_computing",
   "domain": "events",
   "area": "physics",
   "category": "计算技术",
   "tier": 2,
   "name": "三元计算技术",
   "en": "Trinary Computing",
   "icon": "assets/wiki-icons/e37bad52f979a740.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.25",
    "行动速度：+10%",
    "行动难度：-1"
   ],
   "groups": []
  },
  {
   "id": "tech_unique_mutation_crystalline_entity",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "分裂核心",
   "en": "Fissile Cores",
   "icon": "assets/wiki-icons/2d57ea2b374540b2.png",
   "cost": 4000,
   "weight": 0,
   "desc": [
    "解锁部件：分裂核心"
   ],
   "groups": [
    [
     "tech_controlled_mutations_2"
    ]
   ]
  },
  {
   "id": "tech_unique_mutation_cutholoid",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "胃袋喷泉",
   "en": "Gastric Fountain",
   "icon": "assets/wiki-icons/06a781a2fcc7391a.png",
   "cost": 4000,
   "weight": 0,
   "desc": [
    "解锁部件：胃袋喷泉"
   ],
   "groups": [
    [
     "tech_controlled_mutations_2"
    ]
   ]
  },
  {
   "id": "tech_unique_mutation_restorative_enzymes",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "自我再生酶",
   "en": "Restorative Enzymes",
   "icon": "assets/wiki-icons/1c9249d3bf211120.png",
   "cost": 8000,
   "weight": 0,
   "desc": [
    "解锁部件：自我再生酶"
   ],
   "groups": [
    [
     "tech_controlled_mutations_2"
    ]
   ]
  },
  {
   "id": "tech_unique_mutation_space_amoeba",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "吸血鞭毛",
   "en": "Leechcraft",
   "icon": "assets/wiki-icons/36f85fd4fd4c8427.png",
   "cost": 4000,
   "weight": 0,
   "desc": [
    "解锁部件：吸血鞭毛"
   ],
   "groups": [
    [
     "tech_controlled_mutations_2"
    ]
   ]
  },
  {
   "id": "tech_unique_mutation_starborne_biology",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 4,
   "name": "星养生理",
   "en": "Starborne Biology",
   "icon": "assets/wiki-icons/14ca5dd23f00278e.png",
   "cost": 8000,
   "weight": 0,
   "desc": [
    "解锁部件：星养生理"
   ],
   "groups": [
    [
     "tech_controlled_mutations_2"
    ]
   ]
  },
  {
   "id": "tech_unique_mutation_tiyanki",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "群兽合唱",
   "en": "Herdsong Chords",
   "icon": "assets/wiki-icons/825983bbc3942600.png",
   "cost": 4000,
   "weight": 0,
   "desc": [
    "解锁部件：群兽合唱"
   ],
   "groups": [
    [
     "tech_controlled_mutations_2"
    ]
   ]
  },
  {
   "id": "tech_unique_mutation_voidworm",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "剧毒囊肿",
   "en": "Virulent Cysts",
   "icon": "assets/wiki-icons/e288fe41d1f71539.png",
   "cost": 4000,
   "weight": 0,
   "desc": [
    "解锁部件：剧毒囊肿"
   ],
   "groups": [
    [
     "tech_controlled_mutations_2"
    ]
   ]
  },
  {
   "id": "tech_universal_marcophage",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "万能巨噬细胞",
   "en": "Universal Macrophage",
   "icon": "assets/symbols/tech_universal_marcophage.svg",
   "cost": 6000,
   "weight": 0,
   "rare": true,
   "desc": [
    "有机领袖预期寿命：+10%",
    "生物人口增长速度：+10%"
   ],
   "groups": []
  },
  {
   "id": "tech_unusual_senses",
   "domain": "events",
   "area": "physics",
   "category": "粒子物理",
   "tier": 2,
   "name": "异常传感",
   "en": "Unusual Senses",
   "icon": "assets/wiki-icons/7b246a28b90cf4de.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.25 监听哨站为每3个探测阵列提供+1探测强度和探测距离"
   ],
   "groups": []
  },
  {
   "id": "tech_voidworm_immunity",
   "domain": "events",
   "area": "society",
   "category": "生物学",
   "tier": 3,
   "name": "虚空虫免疫",
   "en": "Voidworm Immunity",
   "icon": "assets/wiki-icons/f994e74b03a3ff64.png",
   "cost": 4000,
   "weight": 0,
   "desc": [
    "对虚空虫伤害：+15%",
    "殖民地免受虚空虫轰炸影响。"
   ],
   "groups": []
  },
  {
   "id": "tech_xeno_aesthetics",
   "domain": "events",
   "area": "society",
   "category": "治国术",
   "tier": 2,
   "name": "异星美学",
   "en": "Xeno-Aesthetics",
   "icon": "assets/wiki-icons/ee0b8bb9a5cf0be1.png",
   "cost": 3000,
   "weight": 0,
   "desc": [
    "特使容量：+0.5",
    "对宿敌的伤害：+10%"
   ],
   "groups": []
  },
  {
   "id": "tech_xeno_linguistics",
   "domain": "events",
   "area": "society",
   "category": "治国术",
   "tier": 1,
   "name": "外星语言学",
   "en": "Xeno-Linguistics",
   "icon": "assets/symbols/tech_xeno_linguistics.svg",
   "cost": 1250,
   "weight": 0,
   "factor": 0,
   "rare": true,
   "desc": [
    "第一次接触速度：+20%",
    "研究完成时获得少量影响力。",
    "允许出现著名领袖。",
    "解锁恒星基地建筑：星际招募办公室",
    "解锁恒星基地模块：星际招募办公室"
   ],
   "groups": []
  },
  {
   "id": "tech_zro_launcher",
   "domain": "events",
   "area": "society",
   "category": "灵能学",
   "tier": 5,
   "name": "泽珞发射器",
   "en": "Zro Launchers",
   "icon": "assets/symbols/tech_zro_launcher.svg",
   "cost": 20000,
   "weight": 0,
   "rare": true,
   "desc": [
    "解锁部件：泽珞发射器、泽珞荚",
    "解锁恒星基地模块：泽珞发射炮阵"
   ],
   "groups": []
  }
 ]
};
