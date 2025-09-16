#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');

class FlipperAppCreator {
    constructor() {
        this.templates = {
            'javascript': {
                name: 'JavaScript Application',
                description: 'A JavaScript application using the Momentum SDK',
                files: {
                    'app.js': this.getJavaScriptTemplate(),
                    'manifest.json': this.getManifestTemplate('javascript')
                }
            },
            'c': {
                name: 'C Application',
                description: 'A C application using the Flipper Zero API',
                files: {
                    'app.c': this.getCTemplate(),
                    'app.h': this.getCHeaderTemplate(),
                    'application.fam': this.getFamTemplate(),
                    'manifest.json': this.getManifestTemplate('c')
                }
            },
            'game': {
                name: 'Game Application',
                description: 'A game application with both C and JavaScript components',
                files: {
                    'app.js': this.getGameTemplate(),
                    'game.c': this.getGameCTemplate(),
                    'game.h': this.getGameCHeaderTemplate(),
                    'application.fam': this.getFamTemplate(),
                    'manifest.json': this.getManifestTemplate('game')
                }
            }
        };
    }

    async createApp() {
        console.log(chalk.blue('🎮 Flipper Zero App Creator'));
        console.log(chalk.gray('Create a new application for your Flipper Zero\n'));

        const answers = await inquirer.prompt([
            {
                type: 'input',
                name: 'appName',
                message: 'Application name:',
                validate: (input) => {
                    if (!input || input.trim().length === 0) {
                        return 'Application name is required';
                    }
                    if (!/^[a-zA-Z0-9_-]+$/.test(input)) {
                        return 'Application name can only contain letters, numbers, underscores, and hyphens';
                    }
                    return true;
                }
            },
            {
                type: 'input',
                name: 'description',
                message: 'Description:',
                default: 'A Flipper Zero application'
            },
            {
                type: 'list',
                name: 'template',
                message: 'Choose template:',
                choices: Object.keys(this.templates).map(key => ({
                    name: this.templates[key].name,
                    value: key,
                    short: this.templates[key].description
                }))
            },
            {
                type: 'input',
                name: 'author',
                message: 'Author:',
                default: 'Your Name'
            },
            {
                type: 'input',
                name: 'version',
                message: 'Version:',
                default: '1.0.0'
            }
        ]);

        const appPath = path.join(process.cwd(), 'apps', answers.appName);
        
        if (fs.existsSync(appPath)) {
            const overwrite = await inquirer.prompt([{
                type: 'confirm',
                name: 'overwrite',
                message: `Directory ${appPath} already exists. Overwrite?`,
                default: false
            }]);
            
            if (!overwrite.overwrite) {
                console.log(chalk.yellow('❌ Application creation cancelled'));
                return;
            }
        }

        const spinner = ora('Creating application').start();
        
        try {
            // Create directory
            if (!fs.existsSync(appPath)) {
                fs.mkdirSync(appPath, { recursive: true });
            }

            // Create files
            const template = this.templates[answers.template];
            for (const [filename, content] of Object.entries(template.files)) {
                const filePath = path.join(appPath, filename);
                const processedContent = this.processTemplate(content, answers);
                fs.writeFileSync(filePath, processedContent);
            }

            // Create additional directories
            const subdirs = ['assets', 'src', 'docs'];
            subdirs.forEach(dir => {
                const dirPath = path.join(appPath, dir);
                if (!fs.existsSync(dirPath)) {
                    fs.mkdirSync(dirPath);
                }
            });

            spinner.succeed(chalk.green(`✅ Application created: ${answers.appName}`));
            
            console.log(chalk.blue('\n📁 Application structure:'));
            console.log(chalk.gray(`   apps/${answers.appName}/`));
            console.log(chalk.gray(`   ├── app.js (or app.c)`));
            console.log(chalk.gray(`   ├── manifest.json`));
            console.log(chalk.gray(`   ├── assets/`));
            console.log(chalk.gray(`   ├── src/`));
            console.log(chalk.gray(`   └── docs/`));

            console.log(chalk.blue('\n🚀 Next steps:'));
            console.log(chalk.gray(`   1. cd apps/${answers.appName}`));
            console.log(chalk.gray(`   2. Edit your application files`));
            console.log(chalk.gray(`   3. Run 'npm run build' to build`));
            console.log(chalk.gray(`   4. Run 'npm run flash' to flash to device`));

        } catch (error) {
            spinner.fail(chalk.red(`❌ Failed to create application: ${error.message}`));
        }
    }

    processTemplate(content, answers) {
        return content
            .replace(/\{\{APP_NAME\}\}/g, answers.appName)
            .replace(/\{\{DESCRIPTION\}\}/g, answers.description)
            .replace(/\{\{AUTHOR\}\}/g, answers.author)
            .replace(/\{\{VERSION\}\}/g, answers.version)
            .replace(/\{\{DATE\}\}/g, new Date().toISOString().split('T')[0]);
    }

    getJavaScriptTemplate() {
        return `// {{APP_NAME}} - {{DESCRIPTION}}
// Created by {{AUTHOR}} on {{DATE}}

// Application state
var appState = {
    running: true,
    counter: 0
};

// Initialize application
function init() {
    console.log("{{APP_NAME}} started");
    updateDisplay();
}

// Update display
function updateDisplay() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 32, "{{APP_NAME}}", Align.Center, Align.Center);
    
    GUI.setFont(Font.Secondary);
    GUI.drawStringAligned(64, 48, "Counter: " + appState.counter, Align.Center, Align.Center);
    GUI.update();
}

// Handle input
Input.onInput = function(key) {
    if (key === InputKey.Ok) {
        appState.counter++;
        updateDisplay();
    } else if (key === InputKey.Back) {
        appState.running = false;
    }
};

// Start application
init();
`;
    }

    getCTemplate() {
        return `#include "app.h"
#include <gui/gui.h>
#include <input/input.h>
#include <notification/notification.h>
#include <furi.h>

typedef struct {
    Gui* gui;
    ViewPort* view_port;
    FuriMessageQueue* event_queue;
    int counter;
    bool running;
} {{APP_NAME}}App;

static void {{APP_NAME}}_draw_callback(Canvas* canvas, void* context) {
    {{APP_NAME}}App* app = ({{APP_NAME}}App*)context;
    
    canvas_clear(canvas);
    canvas_set_font(canvas, FontPrimary);
    canvas_draw_string_aligned(canvas, 64, 32, AlignCenter, AlignCenter, "{{APP_NAME}}");
    
    char counter_str[32];
    snprintf(counter_str, sizeof(counter_str), "Counter: %d", app->counter);
    canvas_draw_string_aligned(canvas, 64, 48, AlignCenter, AlignCenter, counter_str);
}

static void {{APP_NAME}}_input_callback(InputEvent* input_event, void* context) {
    {{APP_NAME}}App* app = ({{APP_NAME}}App*)context;
    
    if(input_event->type == InputTypePress) {
        switch(input_event->key) {
            case InputKeyOk:
                app->counter++;
                view_port_update(app->view_port);
                break;
            case InputKeyBack:
                app->running = false;
                break;
            default:
                break;
        }
    }
}

int32_t {{APP_NAME}}_app(void* p) {
    UNUSED(p);
    
    {{APP_NAME}}App* app = malloc(sizeof({{APP_NAME}}App));
    app->counter = 0;
    app->running = true;
    
    app->gui = furi_record_open(RECORD_GUI);
    app->view_port = view_port_alloc();
    app->event_queue = furi_message_queue_alloc(8, sizeof(InputEvent));
    
    view_port_draw_callback_set(app->view_port, {{APP_NAME}}_draw_callback, app);
    view_port_input_callback_set(app->view_port, {{APP_NAME}}_input_callback, app);
    
    gui_add_view_port(app->gui, app->view_port, GuiLayerFullscreen);
    
    InputEvent event;
    while(app->running) {
        if(furi_message_queue_get(app->event_queue, &event, FuriWaitForever) == FuriStatusOk) {
            if(event.type == InputTypePress && event.key == InputKeyBack) {
                app->running = false;
            }
        }
    }
    
    gui_remove_view_port(app->gui, app->view_port);
    view_port_free(app->view_port);
    furi_message_queue_free(app->event_queue);
    furi_record_close(RECORD_GUI);
    free(app);
    
    return 0;
}
`;
    }

    getCHeaderTemplate() {
        return `#pragma once

#include <furi.h>
#include <furi_hal.h>
#include <gui/gui.h>
#include <input/input.h>
#include <notification/notification.h>

int32_t {{APP_NAME}}_app(void* p);
`;
    }

    getFamTemplate() {
        return `[App]
name={{APP_NAME}}
appid={{APP_NAME}}
fap_version={{VERSION}}
fap_author={{AUTHOR}}
fap_description={{DESCRIPTION}}
fap_icon=icon.png
fap_category=Games
fap_web=your-website.com
fap_main_icon=icon.png
`;
    }

    getGameTemplate() {
        return `// {{APP_NAME}} - {{DESCRIPTION}}
// Created by {{AUTHOR}} on {{DATE}}

// Game state
var gameState = {
    running: true,
    score: 0,
    level: 1,
    player: { x: 64, y: 32 },
    enemies: []
};

// Initialize game
function initGame() {
    console.log("{{APP_NAME}} started");
    spawnEnemies();
    updateDisplay();
}

// Spawn enemies
function spawnEnemies() {
    gameState.enemies = [];
    for(var i = 0; i < gameState.level; i++) {
        gameState.enemies.push({
            x: Math.random() * 128,
            y: Math.random() * 64,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2
        });
    }
}

// Update game
function updateGame() {
    // Update enemies
    gameState.enemies.forEach(function(enemy) {
        enemy.x += enemy.vx;
        enemy.y += enemy.vy;
        
        // Bounce off walls
        if(enemy.x < 0 || enemy.x > 128) enemy.vx = -enemy.vx;
        if(enemy.y < 0 || enemy.y > 64) enemy.vy = -enemy.vy;
    });
    
    // Check collisions
    gameState.enemies.forEach(function(enemy, index) {
        var dx = enemy.x - gameState.player.x;
        var dy = enemy.y - gameState.player.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        
        if(distance < 10) {
            gameState.enemies.splice(index, 1);
            gameState.score += 10;
        }
    });
    
    // Level up
    if(gameState.enemies.length === 0) {
        gameState.level++;
        spawnEnemies();
    }
}

// Update display
function updateDisplay() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 8, "{{APP_NAME}}", Align.Center, Align.Center);
    
    GUI.setFont(Font.Secondary);
    GUI.drawString(0, 20, "Score: " + gameState.score);
    GUI.drawString(0, 30, "Level: " + gameState.level);
    
    // Draw player
    GUI.drawCircle(gameState.player.x, gameState.player.y, 3);
    
    // Draw enemies
    gameState.enemies.forEach(function(enemy) {
        GUI.drawPixel(enemy.x, enemy.y);
    });
    
    GUI.update();
}

// Handle input
Input.onInput = function(key) {
    if (key === InputKey.Up) {
        gameState.player.y = Math.max(0, gameState.player.y - 5);
    } else if (key === InputKey.Down) {
        gameState.player.y = Math.min(64, gameState.player.y + 5);
    } else if (key === InputKey.Left) {
        gameState.player.x = Math.max(0, gameState.player.x - 5);
    } else if (key === InputKey.Right) {
        gameState.player.x = Math.min(128, gameState.player.x + 5);
    } else if (key === InputKey.Back) {
        gameState.running = false;
    }
    
    updateGame();
    updateDisplay();
};

// Game loop
var gameTimer = Timer.create(100, function() {
    if(gameState.running) {
        updateGame();
        updateDisplay();
    }
});

Timer.start(gameTimer);

// Start game
initGame();
`;
    }

    getGameCTemplate() {
        return `#include "game.h"
#include <gui/gui.h>
#include <input/input.h>
#include <notification/notification.h>
#include <furi.h>

typedef struct {
    int x, y;
} Point;

typedef struct {
    Point pos;
    Point vel;
} Enemy;

typedef struct {
    Gui* gui;
    ViewPort* view_port;
    FuriMessageQueue* event_queue;
    Point player;
    Enemy* enemies;
    int enemy_count;
    int score;
    int level;
    bool running;
} {{APP_NAME}}App;

static void {{APP_NAME}}_draw_callback(Canvas* canvas, void* context) {
    {{APP_NAME}}App* app = ({{APP_NAME}}App*)context;
    
    canvas_clear(canvas);
    canvas_set_font(canvas, FontPrimary);
    canvas_draw_string_aligned(canvas, 64, 8, AlignCenter, AlignCenter, "{{APP_NAME}}");
    
    char score_str[32];
    snprintf(score_str, sizeof(score_str), "Score: %d", app->score);
    canvas_draw_string(canvas, 0, 20, score_str);
    
    char level_str[32];
    snprintf(level_str, sizeof(level_str), "Level: %d", app->level);
    canvas_draw_string(canvas, 0, 30, level_str);
    
    // Draw player
    canvas_draw_circle(canvas, app->player.x, app->player.y, 3);
    
    // Draw enemies
    for(int i = 0; i < app->enemy_count; i++) {
        canvas_draw_pixel(canvas, app->enemies[i].pos.x, app->enemies[i].pos.y);
    }
}

static void {{APP_NAME}}_input_callback(InputEvent* input_event, void* context) {
    {{APP_NAME}}App* app = ({{APP_NAME}}App*)context;
    
    if(input_event->type == InputTypePress) {
        switch(input_event->key) {
            case InputKeyUp:
                app->player.y = MAX(0, app->player.y - 5);
                break;
            case InputKeyDown:
                app->player.y = MIN(64, app->player.y + 5);
                break;
            case InputKeyLeft:
                app->player.x = MAX(0, app->player.x - 5);
                break;
            case InputKeyRight:
                app->player.x = MIN(128, app->player.x + 5);
                break;
            case InputKeyBack:
                app->running = false;
                break;
            default:
                break;
        }
        view_port_update(app->view_port);
    }
}

int32_t {{APP_NAME}}_app(void* p) {
    UNUSED(p);
    
    {{APP_NAME}}App* app = malloc(sizeof({{APP_NAME}}App));
    app->player.x = 64;
    app->player.y = 32;
    app->enemy_count = 3;
    app->enemies = malloc(sizeof(Enemy) * app->enemy_count);
    app->score = 0;
    app->level = 1;
    app->running = true;
    
    // Initialize enemies
    for(int i = 0; i < app->enemy_count; i++) {
        app->enemies[i].pos.x = rand() % 128;
        app->enemies[i].pos.y = rand() % 64;
        app->enemies[i].vel.x = (rand() % 3) - 1;
        app->enemies[i].vel.y = (rand() % 3) - 1;
    }
    
    app->gui = furi_record_open(RECORD_GUI);
    app->view_port = view_port_alloc();
    app->event_queue = furi_message_queue_alloc(8, sizeof(InputEvent));
    
    view_port_draw_callback_set(app->view_port, {{APP_NAME}}_draw_callback, app);
    view_port_input_callback_set(app->view_port, {{APP_NAME}}_input_callback, app);
    
    gui_add_view_port(app->gui, app->view_port, GuiLayerFullscreen);
    
    InputEvent event;
    while(app->running) {
        if(furi_message_queue_get(app->event_queue, &event, FuriWaitForever) == FuriStatusOk) {
            if(event.type == InputTypePress && event.key == InputKeyBack) {
                app->running = false;
            }
        }
    }
    
    gui_remove_view_port(app->gui, app->view_port);
    view_port_free(app->view_port);
    furi_message_queue_free(app->event_queue);
    free(app->enemies);
    furi_record_close(RECORD_GUI);
    free(app);
    
    return 0;
}
`;
    }

    getGameCHeaderTemplate() {
        return `#pragma once

#include <furi.h>
#include <furi_hal.h>
#include <gui/gui.h>
#include <input/input.h>
#include <notification/notification.h>

#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define MIN(a, b) ((a) < (b) ? (a) : (b))

int32_t {{APP_NAME}}_app(void* p);
`;
    }

    getManifestTemplate(type) {
        return `{
  "name": "{{APP_NAME}}",
  "description": "{{DESCRIPTION}}",
  "version": "{{VERSION}}",
  "author": "{{AUTHOR}}",
  "type": "${type}",
  "created": "{{DATE}}",
  "category": "Games",
  "tags": ["flipper-zero", "momentum", "game"],
  "dependencies": [],
  "files": {
    "main": "app.js",
    "assets": []
  },
  "build": {
    "target": "flipper-zero",
    "firmware": "momentum"
  }
}`;
    }
}

// Run the creator
if (require.main === module) {
    const creator = new FlipperAppCreator();
    creator.createApp().catch(console.error);
}

module.exports = FlipperAppCreator;
