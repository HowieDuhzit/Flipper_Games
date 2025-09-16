#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const chalk = require('chalk');
const ora = require('ora');

class FlipperDevServer {
    constructor() {
        this.port = 3000;
        this.watchPaths = ['apps/', 'scripts/', 'assets/'];
        this.isRunning = false;
    }

    start() {
        console.log(chalk.blue('🚀 Starting Flipper Zero Development Server'));
        console.log(chalk.gray('Watching for changes in:'), this.watchPaths.join(', '));
        
        this.isRunning = true;
        this.watchFiles();
        this.startWebServer();
    }

    watchFiles() {
        this.watchPaths.forEach(watchPath => {
            if (fs.existsSync(watchPath)) {
                fs.watch(watchPath, { recursive: true }, (eventType, filename) => {
                    if (filename && this.isRunning) {
                        console.log(chalk.yellow(`📁 File changed: ${filename}`));
                        this.handleFileChange(filename);
                    }
                });
            }
        });
    }

    handleFileChange(filename) {
        const ext = path.extname(filename);
        
        if (ext === '.js') {
            this.buildJavaScript(filename);
        } else if (ext === '.c' || ext === '.h') {
            this.buildC(filename);
        } else if (['.png', '.jpg', '.gif', '.bmp'].includes(ext)) {
            this.processAsset(filename);
        }
    }

    buildJavaScript(filename) {
        const spinner = ora('Building JavaScript application').start();
        
        try {
            // Copy to device or build
            const sourcePath = path.join(process.cwd(), filename);
            const targetPath = path.join(process.cwd(), 'build', filename);
            
            // Ensure build directory exists
            const buildDir = path.dirname(targetPath);
            if (!fs.existsSync(buildDir)) {
                fs.mkdirSync(buildDir, { recursive: true });
            }
            
            // Copy file
            fs.copyFileSync(sourcePath, targetPath);
            
            spinner.succeed(chalk.green(`✅ Built: ${filename}`));
        } catch (error) {
            spinner.fail(chalk.red(`❌ Build failed: ${error.message}`));
        }
    }

    buildC(filename) {
        const spinner = ora('Building C application').start();
        
        try {
            // Use FBT to build C application
            const appName = path.basename(filename, '.c');
            execSync(`fbt application=${appName}`, { stdio: 'pipe' });
            
            spinner.succeed(chalk.green(`✅ Built C app: ${appName}`));
        } catch (error) {
            spinner.fail(chalk.red(`❌ C build failed: ${error.message}`));
        }
    }

    processAsset(filename) {
        const spinner = ora('Processing asset').start();
        
        try {
            // Process image assets
            const sourcePath = path.join(process.cwd(), filename);
            const targetPath = path.join(process.cwd(), 'build', 'assets', filename);
            
            // Ensure assets directory exists
            const assetsDir = path.dirname(targetPath);
            if (!fs.existsSync(assetsDir)) {
                fs.mkdirSync(assetsDir, { recursive: true });
            }
            
            // Copy asset
            fs.copyFileSync(sourcePath, targetPath);
            
            spinner.succeed(chalk.green(`✅ Processed asset: ${filename}`));
        } catch (error) {
            spinner.fail(chalk.red(`❌ Asset processing failed: ${error.message}`));
        }
    }

    startWebServer() {
        const express = require('express');
        const app = express();
        
        app.use(express.static('build'));
        app.use(express.static('docs'));
        
        app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, '../docs/index.html'));
        });
        
        app.get('/api/apps', (req, res) => {
            const appsDir = path.join(process.cwd(), 'apps');
            const apps = [];
            
            if (fs.existsSync(appsDir)) {
                const files = fs.readdirSync(appsDir);
                files.forEach(file => {
                    const filePath = path.join(appsDir, file);
                    const stat = fs.statSync(filePath);
                    
                    if (stat.isDirectory()) {
                        const manifestPath = path.join(filePath, 'manifest.json');
                        if (fs.existsSync(manifestPath)) {
                            const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
                            apps.push({
                                name: manifest.name || file,
                                description: manifest.description || '',
                                version: manifest.version || '1.0.0',
                                path: file
                            });
                        }
                    }
                });
            }
            
            res.json(apps);
        });
        
        app.listen(this.port, () => {
            console.log(chalk.green(`🌐 Development server running on http://localhost:${this.port}`));
            console.log(chalk.gray('Press Ctrl+C to stop'));
        });
    }

    stop() {
        this.isRunning = false;
        console.log(chalk.yellow('🛑 Development server stopped'));
    }
}

// Handle process termination
process.on('SIGINT', () => {
    if (global.devServer) {
        global.devServer.stop();
    }
    process.exit(0);
});

// Start the server
if (require.main === module) {
    global.devServer = new FlipperDevServer();
    global.devServer.start();
}

module.exports = FlipperDevServer;
