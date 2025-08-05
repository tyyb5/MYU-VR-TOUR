var APP_DATA = {
  "scenes": [
    {
      "id": "0-road",
      "name": "Road",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.11515838622687369,
          "pitch": 0.5582017289084451,
          "rotation": 0,
          "target": "1-front-gate"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-front-gate",
      "name": "Front gate",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "yaw": 0.6436907801193783,
        "pitch": -0.2110735250227478,
        "fov": 1.3401592523986738
      },
      "linkHotspots": [
        {
          "yaw": 0.5551794081826706,
          "pitch": 0.5845184992880661,
          "rotation": 0,
          "target": "2-stairs"
        },
        {
          "yaw": 2.024572473538937,
          "pitch": 0.19915060626219194,
          "rotation": 0,
          "target": "0-road"
        },
        {
          "yaw": -0.7300817571668823,
          "pitch": 0.35882753746378526,
          "rotation": 0,
          "target": "9-back-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-stairs",
      "name": "Stairs",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.08020961631226697,
          "pitch": 0.7018047653702979,
          "rotation": 0,
          "target": "1-front-gate"
        },
        {
          "yaw": 1.596031067367389,
          "pitch": 0.4998725697740447,
          "rotation": 0,
          "target": "8-lab"
        },
        {
          "yaw": -1.8727518115213648,
          "pitch": 0.3941487673444204,
          "rotation": 0,
          "target": "3-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-hallway",
      "name": "Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7967409865838775,
          "pitch": 0.2912446926043799,
          "rotation": 0,
          "target": "4-classroom3"
        },
        {
          "yaw": 2.6105588223883753,
          "pitch": 0.3726969920002219,
          "rotation": 0,
          "target": "6-classroom2"
        },
        {
          "yaw": -1.9953616419319875,
          "pitch": 0.23877535722548515,
          "rotation": 0,
          "target": "7-classroom1"
        },
        {
          "yaw": -0.8622032116463565,
          "pitch": 0.3220814034681734,
          "rotation": 0,
          "target": "2-stairs"
        },
        {
          "yaw": 0.587611070022227,
          "pitch": 0.5093049264451359,
          "rotation": 0,
          "target": "5-moot-court"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-classroom3",
      "name": "Classroom3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.011782168005993299,
          "pitch": 0.17206462595298433,
          "rotation": 0,
          "target": "3-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-moot-court",
      "name": "Moot Court",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.9290523116792624,
          "pitch": 0.29366530062765506,
          "rotation": 0,
          "target": "3-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-classroom2",
      "name": "Classroom2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.556293844263543,
          "pitch": 0.20923388978198965,
          "rotation": 0,
          "target": "3-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-classroom1",
      "name": "Classroom1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.075228392702483,
          "pitch": 0.3349237193346646,
          "rotation": 0,
          "target": "3-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-lab",
      "name": "Lab",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.137218076309127,
          "pitch": 0.32679872715780434,
          "rotation": 0,
          "target": "8-lab"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-back-area",
      "name": "Back area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 100,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.1757093765916924,
          "pitch": 0.01874962929123747,
          "rotation": 0,
          "target": "2-stairs"
        },
        {
          "yaw": -1.180175124626869,
          "pitch": 0.3753311492433795,
          "rotation": 0,
          "target": "1-front-gate"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
