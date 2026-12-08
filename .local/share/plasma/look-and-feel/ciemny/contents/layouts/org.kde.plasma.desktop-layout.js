var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
            ],
            "config": {
                "/": {
                    "ItemGeometries-1536x864": "",
                    "ItemGeometries-1920x1080": "",
                    "ItemGeometriesHorizontal": "",
                    "formfactor": "0",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                },
                "/ConfigDialog": {
                    "DialogHeight": "630",
                    "DialogWidth": "810"
                },
                "/Wallpaper/org.kde.image/General": {
                    "Image": "file:///home/bartek/.local/share/wallpapers/wallpaper.jpg",
                    "SlidePaths": "/home/bartek/.local/share/wallpapers/,/usr/share/wallpapers/"
                },
                "/Wallpaper/org.kde.potd/General": {
                    "Provider": "bing"
                }
            },
            "wallpaperPlugin": "org.kde.image"
        }
    ],
    "panels": [
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "305",
                            "popupWidth": "312"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "alphaSort": "true",
                            "customButtonImage": "pacman",
                            "favoriteSystemActions": "",
                            "favoritesPortedToKAstats": "true",
                            "showIconsRootLevel": "true",
                            "showRecentApps": "false",
                            "showRecentDocs": "false",
                            "useCustomButtonImage": "true"
                        }
                    },
                    "plugin": "org.kde.plasma.kicker"
                },
                {
                    "config": {
                        "/General": {
                            "expanding": "false",
                            "length": "20"
                        }
                    },
                    "plugin": "org.kde.plasma.panelspacer"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "actionsOrder": "lockScreen,switchUser,requestShutDown,requestReboot,requestLogout,requestLogoutScreen,suspendToRam,suspendToDisk",
                            "show_lockScreen": "false",
                            "show_requestLogoutScreen": "false",
                            "show_requestReboot": "true",
                            "show_requestShutDown": "true"
                        }
                    },
                    "plugin": "org.kde.plasma.lock_logout"
                },
                {
                    "config": {
                        "/General": {
                            "expanding": "false",
                            "length": "20"
                        }
                    },
                    "plugin": "org.kde.plasma.panelspacer"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                },
                {
                    "config": {
                        "/": {
                            "localPath": "/home/bartek/.local/share/plasma_icons/org.kde.spectacle (2).desktop",
                            "url": "file:///usr/share/applications/org.kde.spectacle.desktop"
                        }
                    },
                    "plugin": "org.kde.plasma.icon"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "iconSpacing": "3",
                            "indicateAudioStreams": "false",
                            "launchers": "preferred://filemanager,preferred://browser,applications:firefox.desktop,applications:discord.desktop,applications:org.telegram.desktop.desktop,applications:org.kde.okular.desktop,applications:org.kde.kwrite.desktop,applications:org.kde.gwenview.desktop,applications:io.github.Faugus.faugus-launcher.desktop,applications:audacious.desktop"
                        }
                    },
                    "plugin": "org.kde.plasma.icontasks"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.panelspacer"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "357",
                            "popupWidth": "396"
                        }
                    },
                    "plugin": "org.kde.plasma.calculator"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "282",
                            "popupWidth": "477"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "color": "translucent",
                            "cursorPosition": "0",
                            "fontSize": "10",
                            "noteId": "c6f36510-5934-4cd7-a0a5-5d3c54dd03"
                        }
                    },
                    "plugin": "org.kde.plasma.notes"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.systemtray"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "451",
                            "popupWidth": "810"
                        },
                        "/Appearance": {
                            "dateDisplayFormat": "BesideTime",
                            "dateFormat": "longDate",
                            "enabledCalendarPlugins": "astronomicalevents,holidaysevents",
                            "fontWeight": "400",
                            "showSeconds": "Always",
                            "showWeekNumbers": "true"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kde.plasma.digitalclock"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "321",
                            "popupWidth": "519"
                        },
                        "/Appearance": {
                            "showPressureInTooltip": "true",
                            "showTemperatureInCompactMode": "true"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/WeatherStation": {
                            "placeDisplayName": "Warsaw, Poland, PL",
                            "placeInfo": "Warsaw, Poland, PL|756135",
                            "provider": "bbcukmet"
                        }
                    },
                    "plugin": "org.kde.plasma.weather"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "fontSize": "150"
                        }
                    },
                    "plugin": "org.kde.netspeedWidget"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.showdesktop"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "2",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "floating": true,
            "floatingApplets": false,
            "height": 1.7777777777777777,
            "hiding": "normal",
            "lengthMode": "fill",
            "location": "bottom",
            "maximumLength": 106.66666666666667,
            "minimumLength": 106.66666666666667,
            "offset": 0,
            "opacity": "adaptive"
        }
    ],
    "serializationFormatVersion": "1"
}
;

plasma.loadSerializedLayout(layout);
