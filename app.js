// カレンダーはじめ(ChatGPTにより出力及び編集(自力))
const calendarBody = document.getElementById('calendarBody');
const monthYear = document.getElementById('monthYear');
const prevMonth = document.getElementById('prevMonth');
const nextMonth = document.getElementById('nextMonth');
let tasks = {};

const currentDate = new Date();

// LocalStorage関連の関数（この項目は制作後だいぶ経過した後に追加したものです．）
function saveToLocalStorage() {
    try {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
        console.log('タスクをLocalStorageに保存しました');
    } catch (error) {
        console.error('LocalStorageへの保存に失敗しました:', error);
    }
}

function loadFromLocalStorage() {
    try {
        const savedTasks = localStorage.getItem('todoTasks');
        if (savedTasks) {
            tasks = JSON.parse(savedTasks);
            console.log('LocalStorageからタスクを読み込みました');
        }
    } catch (error) {
        console.error('LocalStorageからの読み込みに失敗しました:', error);
        tasks = {}; // エラー時は空のオブジェクトで初期化
    }
}

// ページ読み込み時にLocalStorageからデータを復元（この項目は制作後だいぶ経過した後に追加したものです．）
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    renderCalendar(currentDate);
    updateTaskCount(); // カレンダーのハイライトを更新
    
    // 警告文モーダルを表示
    showWarningModal();
});

// 警告文モーダルの表示（この項目は制作後だいぶ経過した後に追加したものです．）
function showWarningModal() {
    const warningModal = document.getElementById('warning-modal');
    const warningBtn = document.getElementById('warning-ok-btn');
    
    // モーダルを表示
    warningModal.style.display = 'block';
    
    // ボタンクリックでモーダルを閉じる
    warningBtn.addEventListener('click', () => {
        warningModal.style.display = 'none';
    });
    
    // モーダル外クリックでは閉じない（必ず読ませる）
    warningModal.addEventListener('click', (e) => {
        if (e.target === warningModal) {
            // モーダル外クリックを無視
            return;
        }
    });
}

function renderCalendar(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const now = new Date();

    // 月の名前と年を表示
    monthYear.textContent = `${year}年 ${month + 1}月`;

    // 月初と月末の日付を取得
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    // 前月末の日付を取得
    const preLastDate = new Date(year, month, 0).getDate();

    // カレンダーをリセット
    calendarBody.innerHTML = '';

    let row = document.createElement('tr');

    // 空きマスを埋める（前月の日付）
    for (let i = 0; i < firstDay; i++) {
        const cell = document.createElement('td');
        cell.textContent = preLastDate - firstDay + 1 + i;
        cell.classList.add('empty');
        row.appendChild(cell);
    }

    // 今月の日付を埋める
    for (let date = 1; date <= lastDate; date++) {
        const cell = document.createElement('td');
        cell.textContent = date;
        const dayweek = (firstDay + date - 1) % 7;
        if (dayweek === 0) {
            cell.classList.add('sunday'); // 日曜日
        } else if (dayweek === 6) {
            cell.classList.add('saturday'); // 土曜日
        }
        if (year === now.getFullYear() && (month + 1) === (now.getMonth() + 1) && date === now.getDate()) {
            cell.classList.add('current-day')
        }

        row.appendChild(cell);

        if ((firstDay + date) % 7 === 0) {
            calendarBody.appendChild(row);
            row = document.createElement('tr');
        }
    }

    // 空きマスを埋める（次月の日付）
    let nextDate = 1;
    while (row.children.length < 7) {
        const cell = document.createElement('td');
        cell.textContent = nextDate++;
        cell.classList.add('empty');
        row.appendChild(cell);
    }
    const celldate = document.getElementById("calendarBody");
    celldate.addEventListener("click", (e) => {
        const empty = e.target;
        if (empty.classList.contains("empty")) {
            return;
        }
        const modal = document.getElementById("modal-id");
        const day = e.target.innerText;
        modal.style.display = "block";
        if (day) {
            handleDateClick(year, month + 1, day);
        }
    })
    calendarBody.appendChild(row);
}
// モーダルを閉じるコード
window.onclick = function (e) {
    const modal = document.getElementById("modal-id");
    if (e.target === modal) {
        modal.style.display = "none";
    }
}
// ボタンのクリックイベント
prevMonth.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);
});

nextMonth.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
});

// 初期表示
renderCalendar(currentDate);
// カレンダー終わり

// Todoリストスタート
let selectdate = null;
// カレンダーのセルをクリックした際の関数
function handleDateClick(year, month, day) {
    selectdate = new Date(year, month - 1, day);
    const date_display = document.getElementById("selected");
    if (date_display) {
        date_display.innerHTML = `<span id="Date">${year}年${month}月${day}日</span>`;
        // memorytaskは○○年○○月○○日で表現される．padStartとは２月という表記ではなく，０２月という表記
        const memorytask = `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, '0')}`;
        const todolist = document.getElementById("todolist");
        todolist.innerHTML = "";
        if (tasks[memorytask]) {
            tasks[memorytask].forEach((task) => {
                const Task = document.createElement("li");
                Task.textContent = task;
                // Task.addEventListener("click", (index) => {
                //     const trash = document.getElementById("todo-trash");
                //     const deadline = document.getElementById("deadline-tasks");
                //     if (Task.parentElement === trash || Task.parentElement === deadline) {
                //         console.log("使えません．")
                //         return;
                //     }
                //     trash.appendChild(Task);
                //     Task.style.textDecoration = "line-through";
                //     tasks[memorytask].splice(index, 1);
                //     updateTaskCount();
                // })
                todolist.appendChild(Task);
            })
        }
    }
}
// タスクを管理するオブジェクト

function addTodo() {
    const input = document.getElementById("input-todo").value;
    if (!selectdate) {
        alert("日付を選択してください");
        return;
    }
    // dateは言わずもがな，datetimeつまり期限の値．
    const date = document.getElementById("datetime").value;
    if (input === "" || !date) {
        alert("入力してください");
        return;
    }
    const todolist = document.getElementById("todolist");
    const Task = document.createElement("li");

    // 期限の値をそれぞれ，定数として格納する．
    const year = new Date(date).getFullYear();
    const month = new Date(date).getMonth();
    const day = new Date(date).getDate();
    const hour = new Date(date).getHours();
    const minute = new Date(date).getMinutes();

    Task.innerHTML = `${input}<span class="deadline">（期限：${year}年${(month + 1).toString().padStart(2, '0')}月${day.toString().padStart(2, '0')}日${hour.toString().padStart(2, '0')}時${minute.toString().padStart(2, '0')}分）</span>`;
    todolist.appendChild(Task);

    // クリックした日付のそれぞれの年，月，日を定数として格納
    const memorytask = `${selectdate.getFullYear()}-${(selectdate.getMonth() + 1).toString().padStart(2, '0')}-${selectdate.getDate().toString().padStart(2, '0')}`;
    if (!tasks[memorytask]) {
        tasks[memorytask] = [];
    }
    tasks[memorytask].push(Task.innerText);
    // タスクをクリックしたら取り消し線が引かれる．
    Task.addEventListener("click", (index) => {
        const trash = document.getElementById("todo-trash");
        const deadline = document.getElementById("deadline-tasks");
        if (Task.parentElement === trash || Task.parentElement === deadline) {
            console.log("使えません．")
            return;
        }
        trash.appendChild(Task);
        Task.style.textDecoration = "line-through";
        tasks[memorytask].splice(index, 1);
        updateTaskCount();
        // LocalStorageに保存
        saveToLocalStorage();
    })
    // 入力エリアを空にする．
    document.getElementById("input-todo").value = "";
    document.getElementById("datetime").value = "";
    updateTaskCount();
    // LocalStorageに保存
    saveToLocalStorage();
}

// タスクの有無によりセルに色を付ける関数．
function updateTaskCount() {
    console.log("updateTaskCount()が呼び出されました．");
    const rows = calendarBody.querySelectorAll('tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach(cell => {
            const day = cell.textContent;
            if (!day) {
                return;
            }
            const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            cell.classList.remove("has-tasks")
            if (tasks[dateKey] && tasks[dateKey].length > 0) {
                cell.classList.add("has-tasks")
            }
        })
    })
}
// 期限チェックの最適化
const checkdeadline = () => {
    const now = new Date();
    const deadlineTask = document.getElementById("deadline-tasks");
    let hasChanges = false;
    
    // 現在表示されているタスクのみをチェック
    const todolist = document.getElementById("todolist");
    const currentTasks = todolist.getElementsByTagName("li");
    const counttask = currentTasks.length;
    
    // 残りタスク数の更新
    document.getElementById("remain-task").innerText = counttask;
    
    // 期限切れタスクのチェック（現在表示中のタスクのみ）
    Array.from(currentTasks).forEach((task, index) => {
        const deadlineElement = task.querySelector(".deadline");
        if (!deadlineElement) return;
        
        const deadlineText = deadlineElement.innerText;
        const deadlineDay = deadlineText.replace(/期限：|（|）/g, "").trim();
        const deadlineDay2 = deadlineDay.replace(/(\d{4})年(\d{1,2})月(\d{1,2})日(\d{1,2})時(\d{1,2})分/, "$1/$2/$3 $4:$5");
        const deadline = new Date(deadlineDay2);
        
        if (deadline <= now && !task.parentElement.classList.contains("deadline-task")) {
            deadlineTask.appendChild(task);
            task.style.textDecoration = "line-through";
            hasChanges = true;
        }
    });
    
    // 変更があった場合のみカレンダーの更新
    if (hasChanges && selectdate) {
        const memorytask = `${selectdate.getFullYear()}-${(selectdate.getMonth() + 1).toString().padStart(2, '0')}-${selectdate.getDate().toString().padStart(2, '0')}`;
        if (tasks[memorytask]) {
            // 期限切れタスクを配列から削除
            tasks[memorytask] = tasks[memorytask].filter(taskText => {
                const deadlineMatch = taskText.match(/期限：(\d{4})年(\d{1,2})月(\d{1,2})日(\d{1,2})時(\d{1,2})分/);
                if (deadlineMatch) {
                    const taskDeadline = new Date(`${deadlineMatch[1]}/${deadlineMatch[2]}/${deadlineMatch[3]} ${deadlineMatch[4]}:${deadlineMatch[5]}`);
                    return taskDeadline > now;
                }
                return true;
            });
        }
        updateTaskCount();
        // LocalStorageに保存
        saveToLocalStorage();
    }
}

// より効率的な間隔でチェック（30秒間隔に変更）
setInterval(checkdeadline, 30000);

// ページフォーカス時にチェック
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        checkdeadline();
    }
});

function deleteTasksByDate(dateKey) {
    if (tasks[dateKey]) {
        tasks[dateKey].forEach(taskText => {
            const todolist = document.getElementById("todolist");
            const taskItems = todolist.querySelectorAll("li");
            taskItems.forEach(task => {
                if (task.textContent.includes(taskText)) {
                    task.remove();
                }
            });
        });
        delete tasks[dateKey]; // オブジェクトからタスク情報を削除
    }
    updateTaskCount();
    updateTaskHighlights();
    // LocalStorageに保存
    saveToLocalStorage();
}

// 日付を選択した状態ですべてのタスクを削除する
function deleteAllTasks() {
    if (!selectdate) {
        alert("日付を選択してください。");
        return;
    }
    const dateKey = `${selectdate.getFullYear()}-${(selectdate.getMonth() + 1).toString().padStart(2, '0')}-${selectdate.getDate().toString().padStart(2, '0')}`;
    const confirmDelete = confirm(`${dateKey} のすべてのタスクを削除しますか？`);
    if (confirmDelete) {
        deleteTasksByDate(dateKey);
        alert("すべてのタスクを削除しました。");
    }
}

// カレンダーのセルに応じたタスク数ハイライトを更新
function updateTaskHighlights() {
    const rows = calendarBody.querySelectorAll('tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach(cell => {
            const day = cell.textContent;
            if (!day || cell.classList.contains("empty")) return;

            const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            cell.classList.remove("has-tasks");
            if (tasks[dateKey] && tasks[dateKey].length > 0) {
                cell.classList.add("has-tasks");
            }
        });
    });
}

// ボタンのイベントをHTMLに追加
document.getElementById("deleteAllTasksButton").addEventListener("click", deleteAllTasks);

// 選択したタスクを削除する機能
function deleteSelectedTasks() {
    if (!selectdate) {
        alert("日付を選択してください。");
        return;
    }
    
    const todolist = document.getElementById("todolist");
    const selectedTasks = todolist.querySelectorAll("li.selected");
    
    if (selectedTasks.length === 0) {
        alert("削除するタスクを選択してください。");
        return;
    }
    
    const confirmDelete = confirm(`${selectedTasks.length}個のタスクを削除しますか？`);
    if (!confirmDelete) {
        return;
    }
    
    const memorytask = `${selectdate.getFullYear()}-${(selectdate.getMonth() + 1).toString().padStart(2, '0')}-${selectdate.getDate().toString().padStart(2, '0')}`;
    
    selectedTasks.forEach(task => {
        const taskText = task.textContent;
        // タスク配列から削除
        if (tasks[memorytask]) {
            const index = tasks[memorytask].indexOf(taskText);
            if (index > -1) {
                tasks[memorytask].splice(index, 1);
            }
        }
        // DOMから削除
        task.remove();
    });
    
    updateTaskCount();
    // LocalStorageに保存
    saveToLocalStorage();
    alert("選択したタスクを削除しました。");
}

// タスクの選択機能を追加
function addTaskSelection() {
    const todolist = document.getElementById("todolist");
    const tasks = todolist.querySelectorAll("li");
    
    tasks.forEach(task => {
        task.addEventListener("click", function(e) {
            // 期限部分をクリックした場合は完了処理
            if (e.target.classList.contains("deadline")) {
                return;
            }
            
            // Ctrlキーを押しながらクリックで選択
            if (e.ctrlKey || e.metaKey) {
                this.classList.toggle("selected");
                e.preventDefault();
            } else {
                // 通常のクリックで完了処理
                const trash = document.getElementById("todo-trash");
                const deadline = document.getElementById("deadline-tasks");
                if (this.parentElement === trash || this.parentElement === deadline) {
                    console.log("使えません。")
                    return;
                }
                trash.appendChild(this);
                this.style.textDecoration = "line-through";
                
                // タスク配列から削除
                const memorytask = `${selectdate.getFullYear()}-${(selectdate.getMonth() + 1).toString().padStart(2, '0')}-${selectdate.getDate().toString().padStart(2, '0')}`;
                const taskText = this.textContent;
                if (tasks[memorytask]) {
                    const index = tasks[memorytask].indexOf(taskText);
                    if (index > -1) {
                        tasks[memorytask].splice(index, 1);
                    }
                }
                updateTaskCount();
            }
        });
    });
}

// タスク選択のスタイルを追加
const style = document.createElement('style');
style.textContent = `
    #todolist li.selected {
        background-color: #007bff !important;
        color: white !important;
        border-left-color: #0056b3 !important;
    }
    
    #todolist li.selected:hover {
        background-color: #0056b3 !important;
    }
`;
document.head.appendChild(style);

// 初期化時にタスク選択機能を追加
document.addEventListener('DOMContentLoaded', function() {
    // タスク選択機能を定期的に追加（モーダルが開かれたときに）
    setInterval(() => {
        const todolist = document.getElementById("todolist");
        if (todolist && todolist.children.length > 0) {
            addTaskSelection();
        }
    }, 1000);
});



