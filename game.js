// 抽象派大冒险 - 游戏引擎
const game = {
    // 游戏状态
    state: {
        currentPassage: 'start',
        luck: 50,
        wealth: 50,
        fame: 50,
        choiceCount: 0,
        chapter: '序章',
        flags: {},
        history: []
    },

    // 初始化游戏
    init() {
        this.loadTheme();
        this.goTo('start');
        this.updateStats();
    },

    // 前往指定段落
    goTo(passageId) {
        const passage = storyData[passageId];
        if (!passage) {
            console.error('找不到段落:', passageId);
            return;
        }

        this.state.currentPassage = passageId;
        this.state.history.push(passageId);
        
        if (passage.chapter) {
            this.state.chapter = passage.chapter;
        }

        // 应用效果
        if (passage.effects) {
            this.applyEffects(passage.effects);
        }

        this.renderPassage(passage);
        this.renderChoices(passage.choices || []);
        this.updateStats();
    },

    // 渲染段落内容
    renderPassage(passage) {
        const titleEl = document.getElementById('passage-title');
        const textEl = document.getElementById('passage-text');
        
        titleEl.textContent = passage.title || '';
        titleEl.className = 'fade-in';
        
        // 处理文本中的变量替换
        let text = passage.text;
        text = text.replace(/\{luck\}/g, this.state.luck);
        text = text.replace(/\{wealth\}/g, this.state.wealth);
        text = text.replace(/\{fame\}/g, this.state.fame);
        
        // 分段处理
        const paragraphs = text.split('\n').filter(p => p.trim());
        textEl.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
        textEl.className = 'fade-in';

        document.getElementById('chapter-name').textContent = this.state.chapter;
    },

    // 渲染选项
    renderChoices(choices) {
        const choicesEl = document.getElementById('choices');
        choicesEl.innerHTML = '';

        choices.forEach((choice, index) => {
            // 检查条件
            if (choice.condition && !this.checkCondition(choice.condition)) {
                return;
            }

            const btn = document.createElement('button');
            btn.className = 'choice-btn fade-in';
            btn.style.animationDelay = `${index * 0.1}s`;
            
            let btnText = choice.text;
            if (choice.hint) {
                btnText += `<span class="choice-hint">${choice.hint}</span>`;
            }
            btn.innerHTML = btnText;

            btn.onclick = () => this.makeChoice(choice);
            choicesEl.appendChild(btn);
        });
    },

    // 做出选择
    makeChoice(choice) {
        this.state.choiceCount++;
        document.getElementById('choice-count').textContent = this.state.choiceCount;

        if (choice.effects) {
            this.applyEffects(choice.effects);
        }

        if (choice.next) {
            this.goTo(choice.next);
        }
    },

    // 应用效果
    applyEffects(effects) {
        if (effects.luck) this.state.luck = Math.max(0, Math.min(100, this.state.luck + effects.luck));
        if (effects.wealth) this.state.wealth = Math.max(0, Math.min(100, this.state.wealth + effects.wealth));
        if (effects.fame) this.state.fame = Math.max(0, Math.min(100, this.state.fame + effects.fame));
        if (effects.flags) {
            Object.assign(this.state.flags, effects.flags);
        }
    },

    // 检查条件
    checkCondition(condition) {
        if (condition.luck !== undefined) {
            if (condition.luck > 0 && this.state.luck < condition.luck) return false;
            if (condition.luck < 0 && this.state.luck > Math.abs(condition.luck)) return false;
        }
        if (condition.wealth !== undefined) {
            if (condition.wealth > 0 && this.state.wealth < condition.wealth) return false;
            if (condition.wealth < 0 && this.state.wealth > Math.abs(condition.wealth)) return false;
        }
        if (condition.fame !== undefined) {
            if (condition.fame > 0 && this.state.fame < condition.fame) return false;
            if (condition.fame < 0 && this.state.fame > Math.abs(condition.fame)) return false;
        }
        if (condition.flag) {
            if (!this.state.flags[condition.flag]) return false;
        }
        return true;
    },

    // 更新状态显示
    updateStats() {
        document.getElementById('luck-value').textContent = this.state.luck;
        document.getElementById('wealth-value').textContent = this.state.wealth;
        document.getElementById('fame-value').textContent = this.state.fame;
        
        document.getElementById('luck-bar').style.width = this.state.luck + '%';
        document.getElementById('wealth-bar').style.width = this.state.wealth + '%';
        document.getElementById('fame-bar').style.width = this.state.fame + '%';
    },

    // 主题切换
    toggleTheme() {
        const body = document.body;
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
        this.notify('主题已切换');
    },

    loadTheme() {
        const saved = localStorage.getItem('theme');
        if (saved === 'light') {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
        }
    },

    // 存档系统
    showSaveMenu() {
        const overlay = document.getElementById('modal-overlay');
        const content = document.getElementById('modal-content');
        overlay.classList.remove('hidden');
        
        let html = '';
        for (let i = 1; i <= 5; i++) {
            const save = localStorage.getItem('save_' + i);
            const saveData = save ? JSON.parse(save) : null;
            
            html += `<div class="save-slot">
                <div class="save-slot-title">存档位 ${i}</div>
                <div class="save-slot-info">${saveData ? 
                    `章节: ${saveData.chapter} | 选择: ${saveData.choiceCount}次 | ${saveData.date}` : 
                    '空存档'}</div>
                <div class="save-actions">
                    <button class="btn-save" onclick="game.saveGame(${i})">保存</button>
                    <button class="btn-load" onclick="game.loadGame(${i})" ${saveData ? '' : 'disabled'}>读取</button>
                    <button class="btn-delete" onclick="game.deleteSave(${i})" ${saveData ? '' : 'disabled'}>删除</button>
                </div>
            </div>`;
        }
        content.innerHTML = html;
    },

    closeModal() {
        document.getElementById('modal-overlay').classList.add('hidden');
    },

    saveGame(slot) {
        const saveData = {
            state: this.state,
            date: new Date().toLocaleString('zh-CN'),
            chapter: this.state.chapter,
            choiceCount: this.state.choiceCount
        };
        localStorage.setItem('save_' + slot, JSON.stringify(saveData));
        this.notify('游戏已保存到存档位 ' + slot);
        this.showSaveMenu();
    },

    loadGame(slot) {
        const save = localStorage.getItem('save_' + slot);
        if (save) {
            const saveData = JSON.parse(save);
            this.state = saveData.state;
            this.goTo(this.state.currentPassage);
            this.closeModal();
            this.notify('已读取存档位 ' + slot);
        }
    },

    deleteSave(slot) {
        if (confirm('确定要删除存档位 ' + slot + ' 吗？')) {
            localStorage.removeItem('save_' + slot);
            this.showSaveMenu();
            this.notify('存档已删除');
        }
    },

    // 重新开始
    restart() {
        if (confirm('确定要重新开始游戏吗？当前进度将丢失。')) {
            this.state = {
                currentPassage: 'start',
                luck: 50,
                wealth: 50,
                fame: 50,
                choiceCount: 0,
                chapter: '序章',
                flags: {},
                history: []
            };
            this.goTo('start');
            this.notify('游戏已重新开始');
        }
    },

    // 通知
    notify(message) {
        const notif = document.getElementById('notification');
        notif.textContent = message;
        notif.classList.remove('hidden');
        notif.classList.add('show');
        
        setTimeout(() => {
            notif.classList.remove('show');
        }, 2000);
    }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => game.init());
