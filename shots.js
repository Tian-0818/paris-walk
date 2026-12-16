// Timecodes use minutes, seconds and frames at 24 fps.
const filmShots = [
  {
    "number": 1,
    "start": 0.0,
    "timecode": "00:00:00",
    "lens": null,
    "aperture": null,
    "title": [
      "从方块到庭院",
      "The courtyard takes shape"
    ],
    "description": [
      "在 Blender 里分层重演搭建，先铺庭院、立起宫墙，再装上金字塔的骨架和玻璃。",
      "Eleven groups of objects assemble in the Blender viewport. The palace walls rise first, followed by the steel grid and the glass."
    ],
    "alt": [
      "Blender 视口中正在组装的玻璃金字塔",
      "Blender viewport assembling the pyramid in the Louvre courtyard"
    ]
  },
  {
    "number": 2,
    "start": 6.0,
    "timecode": "00:06:00",
    "lens": 27.286,
    "aperture": 4.58,
    "title": [
      "暮色中的金字塔",
      "Pyramid at dusk"
    ],
    "description": [
      "沿用上一帧的相机，灯光亮起后绕过塔角，看玻璃上的天光逐格移动。",
      "The camera holds its position across the cut, then rounds the corner of the pyramid as the sky slides across the panes."
    ],
    "alt": [
      "深蓝色暮天下亮灯的玻璃金字塔",
      "The illuminated glass pyramid against a deep blue sky"
    ]
  },
  {
    "number": 3,
    "start": 10.5,
    "timecode": "00:10:12",
    "lens": 28.28,
    "aperture": 5.6,
    "title": [
      "蓝调时刻",
      "Blue hour"
    ],
    "description": [
      "从斜上方沿金字塔转向入口，宫墙灯光映在湿石板上。",
      "From above, the camera turns towards the entrance. The wings of the palace reflect in the rain-darkened paving."
    ],
    "alt": [
      "庭院上空，宫墙灯光映在湿石板上",
      "An elevated view of the Louvre reflected in wet paving"
    ]
  },
  {
    "number": 4,
    "start": 15.0,
    "timecode": "00:15:00",
    "lens": 23.31,
    "aperture": 4.25,
    "title": [
      "落日与喷泉",
      "Fountain at sunset"
    ],
    "description": [
      "逆光穿过内圈水柱，太阳的倒影滑过池边。",
      "Sunlight falls between the jets of the inner fountain and runs along the edge of the pool."
    ],
    "alt": [
      "夕阳逆光下的喷泉与金字塔",
      "Backlit fountain and pyramid at sunset"
    ]
  },
  {
    "number": 5,
    "start": 18.75,
    "timecode": "00:18:18",
    "lens": 24.27,
    "aperture": 5.64,
    "title": [
      "苏利馆的屋脊",
      "The Sully roofline"
    ],
    "description": [
      "绕向钟楼正面，沿屋脊的铅皮收边看向三角楣上的浮雕与八尊女像柱。",
      "The camera arcs towards the clock pavilion. Metal seams lead the eye to the relief and eight caryatids."
    ],
    "alt": [
      "苏利馆的屋顶、三角楣和女像柱",
      "The pediment and carved figures beneath the slate roof"
    ]
  },
  {
    "number": 6,
    "start": 21.75,
    "timecode": "00:21:18",
    "lens": 24.06,
    "aperture": 5.1,
    "title": [
      "两座金字塔",
      "Two pyramids"
    ],
    "description": [
      "贴近小金字塔横移，远处的玻璃尖顶透过前景的菱格显露出来。",
      "A low tracking shot reveals the distant apex through the smaller pyramid’s diamond lattice."
    ],
    "alt": [
      "从小金字塔的菱格看向主塔",
      "Two glass pyramids, one seen through the other"
    ]
  },
  {
    "number": 7,
    "start": 25.5,
    "timecode": "00:25:12",
    "lens": 19.36,
    "aperture": 3.84,
    "title": [
      "拿破仑庭院",
      "Cour Napoléon"
    ],
    "description": [
      "贴着池沿横移，对照玻璃分格、池水反射和身后的宫墙。",
      "The camera skims the edge of the pool, tracing the grid of the pyramid in the water."
    ],
    "alt": [
      "日光下的拿破仑庭院，金字塔倒映在水池里",
      "The Louvre pyramid reflected in a sunlit pool"
    ]
  },
  {
    "number": 8,
    "start": 29.25,
    "timecode": "00:29:06",
    "lens": 53.5,
    "aperture": 2.078,
    "title": [
      "玻璃入口",
      "The glass entrance"
    ],
    "description": [
      "横过门楣，观察字母、斜撑与玻璃上移动的倒影。",
      "Reflections sweep over the angled supports and the lettering above the museum entrance."
    ],
    "alt": [
      "玻璃入口处的卢浮宫字样与斜撑",
      "Musée du Louvre lettering over the glass entrance"
    ]
  },
  {
    "number": 9,
    "start": 32.25,
    "timecode": "00:32:06",
    "lens": 19.85,
    "aperture": 3.51,
    "title": [
      "螺旋梯与升降台",
      "Spiral staircase"
    ],
    "description": [
      "从上方看扶手转过石阶，留意圆形升降台的金属边缘。",
      "Seen from above, the railing curls around the stone steps and the metal rim of the circular lift."
    ],
    "alt": [
      "从高处俯看大厅里的螺旋梯和升降台",
      "A spiral stair winding around the lift, seen from above"
    ]
  },
  {
    "number": 10,
    "start": 35.25,
    "timecode": "00:35:06",
    "lens": 16.7,
    "aperture": 3.8,
    "title": [
      "仰望玻璃尖顶",
      "Inside the apex"
    ],
    "description": [
      "镜头向上转动，四条棱线汇聚在画面中央。",
      "The camera tilts up until the four edges of the pyramid converge at the centre of the frame."
    ],
    "alt": [
      "玻璃金字塔内部仰视，四条棱线汇聚",
      "Looking straight up through the glass grid of the pyramid"
    ]
  },
  {
    "number": 11,
    "start": 38.25,
    "timecode": "00:38:06",
    "lens": 24.7,
    "aperture": 5.6,
    "title": [
      "庭院俯瞰",
      "Above the courtyard"
    ],
    "description": [
      "从塔尖向上拉远，玻璃菱格和池岸的几何关系逐渐展开。",
      "The viewpoint climbs above the apex until the pyramid and its surrounding pools form a single pattern."
    ],
    "alt": [
      "空中俯瞰整座玻璃金字塔和池岸",
      "Aerial view of the pyramid and the pools of the courtyard"
    ]
  },
  {
    "number": 12,
    "start": 42.75,
    "timecode": "00:42:18",
    "lens": 32.7,
    "aperture": 7.782,
    "title": [
      "从宫殿飞向凯旋门",
      "Towards the Carrousel"
    ],
    "description": [
      "沿中轴退飞，焦点从卢浮宫转到拱门顶端的青铜车马。",
      "Flying back along the central axis, focus shifts from the palace to the bronze quadriga on the arch."
    ],
    "alt": [
      "沿卡鲁塞尔凯旋门中轴回望宫殿",
      "The courtyard seen from the axis of the Arc de Triomphe du Carrousel"
    ]
  },
  {
    "number": 13,
    "start": 48.0,
    "timecode": "00:48:00",
    "lens": 73.0,
    "aperture": 3.54,
    "title": [
      "清晨的郁金香",
      "Morning tulips"
    ],
    "description": [
      "焦点从后排白花移向粉色花瓣，露珠随着花茎轻摆。",
      "Focus moves from the distant white flowers to pink petals, where beads of dew catch the light."
    ],
    "alt": [
      "清晨的粉色郁金香花瓣与露珠",
      "Dew on pink and white tulips in the garden"
    ]
  },
  {
    "number": 14,
    "start": 51.0,
    "timecode": "00:51:00",
    "lens": 66.0,
    "aperture": 1.37,
    "title": [
      "圆池帆影",
      "Sails on the round pond"
    ],
    "description": [
      "沿水面侧移，观察帆角铜环、船舷接缝和水中的倒影。",
      "At water level, the eye catches a brass eyelet, the seam of a hull and a broken reflection."
    ],
    "alt": [
      "圆池水面上的玩具帆船",
      "Small toy sailboats crossing the Grand Bassin Rond"
    ]
  },
  {
    "number": 15,
    "start": 54.75,
    "timecode": "00:54:18",
    "lens": 26.91,
    "aperture": 3.54,
    "title": [
      "八角池晨光",
      "First light on the pond"
    ],
    "description": [
      "从花园座椅之间升起，沿喷泉的弧线看向林荫道。",
      "The camera rises between the garden chairs, following the arc of the water towards the tree-lined walk."
    ],
    "alt": [
      "阳光透过八角池的喷泉照向前景的花园座椅",
      "The sun rises behind the fountains of the octagonal pond"
    ]
  }
];
