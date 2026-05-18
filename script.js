// 模拟数据
const mockData = [
    {
        id: 'CF2024010100001',
        patient: '张三',
        doctor: '李医生',
        dept: '内科',
        amount: '¥128.00',
        shipStatus: '待发货',
        reviewStatus: '待审核',
        time: '2024-01-15 09:30:00',
        gender: '男',
        age: '35岁',
        phone: '138****1234',
        payStatus: '待付款',
        diagnosis: '上呼吸道感染',
        reviewLog: [],
        drugs: [
            { name: '阿莫西林胶囊', spec: '0.5g*24粒/盒 × 2盒', usage: '用法：口服，一次1粒，一日3次' },
            { name: '布洛芬缓释胶囊', spec: '0.3g*20粒/盒 × 1盒', usage: '用法：口服，一次1粒，一日2次' }
        ]
    },
    {
        id: 'CF2024010100002',
        patient: '李四',
        doctor: '王医生',
        dept: '外科',
        amount: '¥256.50',
        shipStatus: '待发货',
        reviewStatus: '初审通过',
        time: '2024-01-15 10:15:00',
        gender: '女',
        age: '28岁',
        phone: '139****5678',
        payStatus: '已付款',
        diagnosis: '急性胃炎',
        reviewLog: [
            { action: '初审通过', operator: '张药师', time: '2024-01-15 11:00:00', result: 'approved' }
        ],
        drugs: [
            { name: '奥美拉唑肠溶胶囊', spec: '20mg*14粒/盒 × 1盒', usage: '用法：口服，一次1粒，一日1次' },
            { name: '铝碳酸镁咀嚼片', spec: '0.5g*30片/盒 × 2盒', usage: '用法：咀嚼，一次2片，一日3次' }
        ]
    },
    {
        id: 'CF2024010100003',
        patient: '王五',
        doctor: '赵医生',
        dept: '儿科',
        amount: '¥89.00',
        shipStatus: '待发货',
        reviewStatus: '待审核',
        time: '2024-01-15 11:00:00',
        gender: '男',
        age: '6岁',
        phone: '137****9012',
        payStatus: '待付款',
        diagnosis: '小儿感冒',
        reviewLog: [],
        drugs: [
            { name: '小儿氨酚黄那敏颗粒', spec: '6g*12袋/盒 × 1盒', usage: '用法：口服，一次半袋，一日3次' }
        ]
    },
    {
        id: 'CF2024010100004',
        patient: '赵六',
        doctor: '李医生',
        dept: '内科',
        amount: '¥345.00',
        shipStatus: '待发货',
        reviewStatus: '审核通过',
        time: '2024-01-15 13:20:00',
        gender: '男',
        age: '52岁',
        phone: '136****3456',
        payStatus: '已付款',
        diagnosis: '高血压',
        reviewLog: [
            { action: '初审通过', operator: '张药师', time: '2024-01-15 14:00:00', result: 'approved' },
            { action: '终审通过', operator: '王主任', time: '2024-01-15 15:30:00', result: 'approved' }
        ],
        drugs: [
            { name: '氨氯地平片', spec: '5mg*28片/盒 × 2盒', usage: '用法：口服，一次1片，一日1次' },
            { name: '缬沙坦胶囊', spec: '80mg*28粒/盒 × 1盒', usage: '用法：口服，一次1粒，一日1次' }
        ]
    },
    {
        id: 'CF2024010100005',
        patient: '孙七',
        doctor: '王医生',
        dept: '妇科',
        amount: '¥178.00',
        shipStatus: '待发货',
        reviewStatus: '待审核',
        time: '2024-01-15 14:05:00',
        gender: '女',
        age: '31岁',
        phone: '135****7890',
        payStatus: '待付款',
        diagnosis: '月经不调',
        reviewLog: [],
        drugs: [
            { name: '益母草颗粒', spec: '15g*9袋/盒 × 2盒', usage: '用法：口服，一次1袋，一日2次' },
            { name: '逍遥丸', spec: '6g*10丸/盒 × 3盒', usage: '用法：口服，一次1丸，一日2次' }
        ]
    },
    {
        id: 'CF2024010100006',
        patient: '周八',
        doctor: '赵医生',
        dept: '骨科',
        amount: '¥420.00',
        shipStatus: '待发货',
        reviewStatus: '已拒绝',
        time: '2024-01-15 15:30:00',
        gender: '男',
        age: '45岁',
        phone: '134****2345',
        payStatus: '已付款',
        diagnosis: '腰椎间盘突出',
        reviewLog: [
            { action: '初审拒绝', operator: '张药师', time: '2024-01-15 16:00:00', result: 'rejected', reason: '剂量超标，建议调整' }
        ],
        drugs: [
            { name: '双氯芬酸钠缓释片', spec: '75mg*20片/盒 × 2盒', usage: '用法：口服，一次1片，一日1次' },
            { name: '甲钴胺片', spec: '0.5mg*20片/盒 × 3盒', usage: '用法：口服，一次1片，一日3次' }
        ]
    },
    {
        id: 'CF2024010100007',
        patient: '吴九',
        doctor: '李医生',
        dept: '皮肤科',
        amount: '¥95.50',
        shipStatus: '待发货',
        reviewStatus: '初审通过',
        time: '2024-01-15 16:10:00',
        gender: '女',
        age: '24岁',
        phone: '133****6789',
        payStatus: '待付款',
        diagnosis: '湿疹',
        reviewLog: [
            { action: '初审通过', operator: '李药师', time: '2024-01-15 17:00:00', result: 'approved' }
        ],
        drugs: [
            { name: '氯雷他定片', spec: '10mg*12片/盒 × 1盒', usage: '用法：口服，一次1片，一日1次' },
            { name: '丁酸氢化可的松乳膏', spec: '20g/支 × 2支', usage: '用法：外用，一日2次，涂于患处' }
        ]
    },
    {
        id: 'CF2024010100008',
        patient: '郑十',
        doctor: '王医生',
        dept: '内科',
        amount: '¥210.00',
        shipStatus: '待发货',
        reviewStatus: '审核通过',
        time: '2024-01-15 17:00:00',
        gender: '男',
        age: '60岁',
        phone: '132****0123',
        payStatus: '已付款',
        diagnosis: '糖尿病',
        reviewLog: [
            { action: '初审通过', operator: '张药师', time: '2024-01-15 17:30:00', result: 'approved' },
            { action: '终审通过', operator: '王主任', time: '2024-01-15 18:00:00', result: 'approved' }
        ],
        drugs: [
            { name: '二甲双胍缓释片', spec: '0.5g*30片/盒 × 2盒', usage: '用法：口服，一次1片，一日2次' },
            { name: '格列美脲片', spec: '2mg*30片/盒 × 1盒', usage: '用法：口服，一次1片，一日1次' }
        ]
    }
];

function getReviewStatusClass(status) {
    switch (status) {
        case '待审核': return 'status-review-waiting';
        case '初审通过': return 'status-review-first-pass';
        case '审核通过': return 'status-review-approved';
        case '已拒绝': return 'status-review-rejected';
        default: return '';
    }
}

function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    data.forEach(item => {
        const tr = document.createElement('tr');
        const shipStatusClass = item.shipStatus === '待发货' ? 'status-pending' : 'status-shipped';
        const reviewStatusClass = getReviewStatusClass(item.reviewStatus);

        tr.innerHTML = `
            <td>${item.id}</td>
            <td>${item.patient}</td>
            <td>${item.doctor}</td>
            <td>${item.dept}</td>
            <td>${item.amount}</td>
            <td><span class="${shipStatusClass}">${item.shipStatus}</span></td>
            <td><span class="${reviewStatusClass}">${item.reviewStatus}</span></td>
            <td>${item.time}</td>
            <td><a class="action-link" data-id="${item.id}">详情</a></td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('totalCount').textContent = data.length;
}

function renderReviewTimeline(item) {
    const timeline = document.getElementById('reviewTimeline');
    timeline.innerHTML = '';

    if (item.reviewLog.length === 0) {
        const li = document.createElement('li');
        li.className = 'review-timeline-item waiting';
        li.innerHTML = `
            <div class="timeline-header">
                <span class="timeline-action">待初审</span>
                <span class="timeline-tag waiting">等待中</span>
            </div>
            <div class="timeline-meta">
                <span>提交时间：${item.time}</span>
            </div>
        `;
        timeline.appendChild(li);
        return;
    }

    item.reviewLog.forEach(log => {
        const li = document.createElement('li');
        const statusClass = log.result === 'approved' ? 'approved' : 'rejected';
        const tagClass = log.result === 'approved' ? 'passed' : 'rejected';
        const tagText = log.result === 'approved' ? '通过' : '拒绝';

        li.className = `review-timeline-item ${statusClass}`;
        li.innerHTML = `
            <div class="timeline-header">
                <span class="timeline-action">${log.action}</span>
                <span class="timeline-tag ${tagClass}">${tagText}</span>
            </div>
            <div class="timeline-meta">
                <span>审核人：${log.operator}</span>
                <span>时间：${log.time}</span>
            </div>
            ${log.reason ? `<div class="timeline-meta"><span>原因：${log.reason}</span></div>` : ''}
        `;
        timeline.appendChild(li);
    });

    if (item.reviewStatus === '初审通过') {
        const li = document.createElement('li');
        li.className = 'review-timeline-item waiting';
        li.innerHTML = `
            <div class="timeline-header">
                <span class="timeline-action">待终审</span>
                <span class="timeline-tag waiting">等待中</span>
            </div>
        `;
        timeline.appendChild(li);
    }
}

function openDrawer(item) {
    const drawer = document.getElementById('detailDrawer');
    const overlay = document.getElementById('drawerOverlay');

    document.getElementById('drawerPatientName').textContent = item.patient;
    document.getElementById('drawerPayStatus').textContent = item.payStatus;
    document.getElementById('drawerPatientGender').textContent = item.gender;
    document.getElementById('drawerPatientAge').textContent = item.age;
    document.getElementById('drawerPatientPhone').textContent = item.phone;
    document.getElementById('drawerPrescNo').textContent = item.id;
    document.getElementById('drawerDoctor').textContent = item.doctor;
    document.getElementById('drawerDept').textContent = item.dept;
    document.getElementById('drawerAmount').textContent = item.amount;
    document.getElementById('drawerTime').textContent = item.time;
    document.getElementById('drawerDiagnosis').textContent = item.diagnosis;

    // 渲染药品列表
    const drugList = document.getElementById('drawerDrugList');
    drugList.innerHTML = '';
    item.drugs.forEach(drug => {
        const drugItem = document.createElement('div');
        drugItem.className = 'drug-item';
        drugItem.innerHTML = `
            <div class="drug-name">${drug.name}</div>
            <div class="drug-spec">${drug.spec}</div>
            <div class="drug-usage">${drug.usage}</div>
        `;
        drugList.appendChild(drugItem);
    });

    // 渲染审核记录
    renderReviewTimeline(item);

    // 根据审核状态显示/隐藏按钮
    const btnApprove = document.getElementById('btnApprove');
    const btnReject = document.getElementById('btnReject');
    const btnFinalApprove = document.getElementById('btnFinalApprove');
    const btnFinalReject = document.getElementById('btnFinalReject');

    btnApprove.classList.add('hidden');
    btnReject.classList.add('hidden');
    btnFinalApprove.classList.add('hidden');
    btnFinalReject.classList.add('hidden');

    if (item.reviewStatus === '待审核') {
        btnApprove.classList.remove('hidden');
        btnReject.classList.remove('hidden');
    } else if (item.reviewStatus === '初审通过') {
        btnFinalApprove.classList.remove('hidden');
        btnFinalReject.classList.remove('hidden');
    }

    // 设置付款状态标签样式
    const payTag = document.getElementById('drawerPayStatus');
    if (item.payStatus === '已付款') {
        payTag.style.background = '#f6ffed';
        payTag.style.color = '#52c41a';
        payTag.style.borderColor = '#b7eb8f';
    } else {
        payTag.style.background = '#fff7e6';
        payTag.style.color = '#fa8c16';
        payTag.style.borderColor = '#ffd591';
    }

    drawer.classList.add('open');
    overlay.classList.add('visible');
    drawer.dataset.currentId = item.id;
}

function closeDrawer() {
    const drawer = document.getElementById('detailDrawer');
    const overlay = document.getElementById('drawerOverlay');
    drawer.classList.remove('open');
    overlay.classList.remove('visible');
}

function getCurrentItem() {
    const drawer = document.getElementById('detailDrawer');
    const id = drawer.dataset.currentId;
    return mockData.find(d => d.id === id);
}

function getNowTime() {
    const now = new Date();
    return now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0') + ' ' +
        String(now.getHours()).padStart(2, '0') + ':' +
        String(now.getMinutes()).padStart(2, '0') + ':' +
        String(now.getSeconds()).padStart(2, '0');
}

document.addEventListener('DOMContentLoaded', function () {
    renderTable(mockData);

    // 表格详情点击
    document.getElementById('tableBody').addEventListener('click', function (e) {
        if (e.target.classList.contains('action-link')) {
            const id = e.target.getAttribute('data-id');
            const item = mockData.find(d => d.id === id);
            if (item) {
                openDrawer(item);
            }
        }
    });

    // 关闭抽屉
    document.getElementById('drawerClose').addEventListener('click', closeDrawer);
    document.getElementById('drawerOverlay').addEventListener('click', closeDrawer);
    document.getElementById('btnCloseDrawer').addEventListener('click', closeDrawer);

    // 初审通过
    document.getElementById('btnApprove').addEventListener('click', function () {
        const item = getCurrentItem();
        if (item) {
            item.reviewStatus = '初审通过';
            item.reviewLog.push({
                action: '初审通过',
                operator: '当前药师',
                time: getNowTime(),
                result: 'approved'
            });
            renderTable(mockData);
            openDrawer(item);
        }
    });

    // 初审拒绝
    document.getElementById('btnReject').addEventListener('click', function () {
        const reason = prompt('请输入拒绝原因：');
        if (reason === null) return;
        const item = getCurrentItem();
        if (item) {
            item.reviewStatus = '已拒绝';
            item.reviewLog.push({
                action: '初审拒绝',
                operator: '当前药师',
                time: getNowTime(),
                result: 'rejected',
                reason: reason || '未填写原因'
            });
            renderTable(mockData);
            openDrawer(item);
        }
    });

    // 终审通过
    document.getElementById('btnFinalApprove').addEventListener('click', function () {
        const item = getCurrentItem();
        if (item) {
            item.reviewStatus = '审核通过';
            item.reviewLog.push({
                action: '终审通过',
                operator: '当前主任',
                time: getNowTime(),
                result: 'approved'
            });
            renderTable(mockData);
            openDrawer(item);
        }
    });

    // 终审拒绝
    document.getElementById('btnFinalReject').addEventListener('click', function () {
        const reason = prompt('请输入拒绝原因：');
        if (reason === null) return;
        const item = getCurrentItem();
        if (item) {
            item.reviewStatus = '已拒绝';
            item.reviewLog.push({
                action: '终审拒绝',
                operator: '当前主任',
                time: getNowTime(),
                result: 'rejected',
                reason: reason || '未填写原因'
            });
            renderTable(mockData);
            openDrawer(item);
        }
    });

    // Tab 切换
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            const tabType = this.getAttribute('data-tab');
            let filteredData = mockData;

            if (tabType === 'pending') {
                filteredData = mockData.filter(d => d.shipStatus === '待发货');
            } else if (tabType === 'refund') {
                filteredData = [];
            }

            renderTable(filteredData);
        });
    });

    // 侧边栏折叠
    document.querySelectorAll('.nav-item-header').forEach(header => {
        header.addEventListener('click', function () {
            const navItem = this.parentElement;
            const arrow = this.querySelector('.nav-arrow');

            if (navItem.querySelector('.nav-submenu')) {
                navItem.classList.toggle('expanded');
                if (arrow) {
                    arrow.classList.toggle('down');
                }
            }
        });
    });

    // 查询按钮
    document.querySelector('.btn-search').addEventListener('click', function () {
        alert('查询功能（演示）');
    });

    // 重置按钮
    document.querySelector('.btn-reset').addEventListener('click', function () {
        document.querySelectorAll('.filter-input').forEach(input => {
            input.value = '';
        });
    });
});
