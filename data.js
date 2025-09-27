var APP_DATA = {
  "scenes": [
    {
      "id": "0-dining",
      "name": "DINING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.532856662789193,
        "pitch": 0.06650127204095746,
        "fov": 1.2996675116209502
      },
      "linkHotspots": [
        {
          "yaw": -1.912502227383051,
          "pitch": -0.045249582217172346,
          "rotation": 0,
          "target": "3-lobby"
        },
        {
          "yaw": 2.9071753091260417,
          "pitch": -0.192685280984632,
          "rotation": 0,
          "target": "2-living"
        },
        {
          "yaw": 2.27067319819532,
          "pitch": 0.022559712594292236,
          "rotation": 0,
          "target": "1-exterior"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-exterior",
      "name": "EXTERIOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.0777145458478401,
        "pitch": 0.01758287380640411,
        "fov": 1.2996675116209502
      },
      "linkHotspots": [
        {
          "yaw": -0.3063492976252711,
          "pitch": 0.05682036126392376,
          "rotation": 0,
          "target": "2-living"
        },
        {
          "yaw": 0.3936861566066643,
          "pitch": 0.06068830175982498,
          "rotation": 0,
          "target": "0-dining"
        },
        {
          "yaw": 0.0777145458478401,
          "pitch": 0.01758287380640411,
          "rotation": 0,
          "target": "3-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-living",
      "name": "LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.7442985472848438,
        "pitch": -0.019780733032211728,
        "fov": 1.2996675116209502
      },
      "linkHotspots": [
        {
          "yaw": 1.124538312815762,
          "pitch": -0.05728195369770894,
          "rotation": 0,
          "target": "3-lobby"
        },
        {
          "yaw": 2.1962646479436625,
          "pitch": -0.05835976439378854,
          "rotation": 0,
          "target": "0-dining"
        },
        {
          "yaw": 2.9978305958424327,
          "pitch": -0.031791281354543344,
          "rotation": 0,
          "target": "1-exterior"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-lobby",
      "name": "LOBBY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.24337263848209467,
        "pitch": 0.1296699447806482,
        "fov": 1.2996675116209502
      },
      "linkHotspots": [
        {
          "yaw": 0.4769796678323903,
          "pitch": -0.10473784995649815,
          "rotation": 0,
          "target": "2-living"
        },
        {
          "yaw": -0.9632556058994926,
          "pitch": -0.007707449727547555,
          "rotation": 0,
          "target": "0-dining"
        },
        {
          "yaw": -0.23809525771553375,
          "pitch": -0.19113015731160488,
          "rotation": 0,
          "target": "1-exterior"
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
