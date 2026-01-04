// 管理页面JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // 模拟数据
    const mockData = {
        articles: [
            { id: 1, title: 'GPT-4技术解析：多模态AI的突破性进展', category: 'ai', author: '张明', date: '2025-01-10', status: 'published' },
            { id: 2, title: '量子霸权时代：谷歌最新量子处理器解析', category: 'quantum', author: '刘洋', date: '2025-01-08', status: 'published' },
            { id: 3, title: '固态电池技术突破：充电10分钟续航1000公里', category: 'energy', author: '王伟', date: '2025-01-05', status: 'published' },
            { id: 4, title: '基因编辑新突破：CRISPR 3.0精准医疗应用', category: 'biotech', author: '李娜', date: '2024-12-28', status: 'draft' },
            { id: 5, title: '火星探测新发现：可能存在微生物迹象', category: 'space', author: '张明', date: '2024-12-25', status: 'published' }
        ],
        products: [
            { id: 1, name: '华为Mate X5折叠屏手机', category: 'consumer', price: 12999, stock: 50, date: '2025-01-15' },
            { id: 2, name: 'Apple Watch Series 10健康版', category: 'health', price: 4999, stock: 120, date: '2025-01-10' },
            { id: 3, name: 'Tesla Solar Roof V4', category: 'energy', price: 2500, stock: 15, date: '2025-01-08' },
            { id: 4, name: '小鹏飞行汽车旅航者X3', category: 'transport', price: 1200000, stock: 3, date: '2025-01-05' },
            { id: 5, name: '特斯拉Optimus Gen 2', category: 'robotics', price: 200000, stock: 8, date: '2025-01-01' }
        ],
        users: [
            { id: 1, username: 'admin', email: 'admin@techinnovation.com', role: 'admin', regDate: '2024-01-01', lastLogin: '2025-01-15', status: 'active' },
            { id: 2, username: 'editor1', email: 'editor1@techinnovation.com', role: 'editor', regDate: '2024-03-15', lastLogin: '2025-01-14', status: 'active' },
            { id: 3, username: 'author1', email: 'author1@techinnovation.com', role: 'author', regDate: '2024-05-20', lastLogin: '2025-01-13', status: 'active' },
            { id: 4, username: 'techfan', email: 'techfan@example.com', role: 'user', regDate: '2024-08-10', lastLogin: '2025-01-12', status: 'active' },
            { id: 5, username: 'researcher', email: 'researcher@example.com', role: 'user', regDate: '2024-10-05', lastLogin: '2025-01-10', status: 'inactive' }
        ],
        messages: [
            { id: 1, name: '王明', email: 'wangming@example.com', subject: '合作咨询', date: '2025-01-15', content: '您好，我们对贵网站的内容很感兴趣，希望探讨合作可能性...', read: false },
            { id: 2, name: '李芳', email: 'lifang@example.com', subject: '文章投稿', date: '2025-01-14', content: '我写了一篇关于人工智能伦理的文章，想投稿给贵网站...', read: true },
            { id: 3, name: '张伟', email: 'zhangwei@example.com', subject: '技术支持', date: '2025-01-13', content: '网站评论功能有时无法提交，希望技术团队能检查一下...', read: false }
        ]
    };
    
    // 1. 登录功能
    const loginForm = document.getElementById('admin-login-form');
    const loginContainer = document.getElementById('login-form');
    const adminPanel = document.getElementById('admin-panel');
    const logoutBtn = document.getElementById('logout-btn');
    const currentUserSpan = document.getElementById('current-user');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('admin-username').value;
            const password = document.getElementById('admin-password').value;
            
            // 简单的验证（实际应用中需要与后端验证）
            if (username === 'admin' && password === 'password123') {
                // 登录成功
                loginContainer.style.display = 'none';
                adminPanel.style.display = 'block';
                currentUserSpan.textContent = username;
                
                // 加载数据
                loadDashboardData();
                loadArticlesTable();
                loadProductsTable();
                loadUsersTable();
                loadMessages();
                
                // 保存登录状态到sessionStorage
                sessionStorage.setItem('adminLoggedIn', 'true');
                sessionStorage.setItem('adminUsername', username);
            } else {
                alert('用户名或密码错误！请使用测试账号: admin / password123');
            }
        });
    }
    
    // 检查是否已登录
    if (sessionStorage.getItem('adminLoggedIn') === 'true') {
        loginContainer.style.display = 'none';
        adminPanel.style.display = 'block';
        currentUserSpan.textContent = sessionStorage.getItem('adminUsername') || '管理员';
        
        // 加载数据
        loadDashboardData();
        loadArticlesTable();
        loadProductsTable();
        loadUsersTable();
        loadMessages();
    }
    
    // 2. 退出登录
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('确定要退出登录吗？')) {
                sessionStorage.removeItem('adminLoggedIn');
                sessionStorage.removeItem('adminUsername');
                loginContainer.style.display = 'block';
                adminPanel.style.display = 'none';
                document.getElementById('admin-username').value = '';
                document.getElementById('admin-password').value = '';
            }
        });
    }
    
    // 3. 管理导航切换
    const adminNavBtns = document.querySelectorAll('.admin-nav-btn');
    const adminTabs = document.querySelectorAll('.admin-tab');
    
    adminNavBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // 更新按钮状态
            adminNavBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应标签页
            adminTabs.forEach(tab => {
                tab.classList.remove('active');
                if (tab.id === `${tabId}-tab`) {
                    tab.classList.add('active');
                }
            });
        });
    });
    
    // 4. 加载仪表盘数据
    function loadDashboardData() {
        // 更新统计数据
        document.getElementById('article-count').textContent = mockData.articles.length;
        document.getElementById('product-count').textContent = mockData.products.length;
        document.getElementById('user-count').textContent = mockData.users.length;
        document.getElementById('message-count').textContent = mockData.messages.filter(m => !m.read).length;
    }
    
    // 5. 文章管理功能
    function loadArticlesTable() {
        const tbody = document.getElementById('articles-table-body');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        mockData.articles.forEach(article => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${article.id}</td>
                <td>${article.title}</td>
                <td>${article.category}</td>
                <td>${article.author}</td>
                <td>${article.date}</td>
                <td><span class="status-badge ${article.status}">${getStatusText(article.status)}</span></td>
                <td class="actions">
                    <button class="action-btn edit-btn" data-id="${article.id}" data-type="article">编辑</button>
                    <button class="action-btn delete-btn" data-id="${article.id}" data-type="article">删除</button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        // 添加事件监听器
        document.querySelectorAll('.edit-btn[data-type="article"]').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                editArticle(id);
            });
        });
        
        document.querySelectorAll('.delete-btn[data-type="article"]').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                deleteArticle(id);
            });
        });
    }
    
    // 6. 添加/编辑文章
    const addArticleBtn = document.getElementById('add-article-btn');
    const articleFormModal = document.getElementById('article-form-modal');
    const articleForm = document.getElementById('article-form');
    const articleFormTitle = document.getElementById('article-form-title');
    
    if (addArticleBtn) {
        addArticleBtn.addEventListener('click', function() {
            articleFormTitle.textContent = '添加新文章';
            articleForm.reset();
            document.getElementById('article-id').value = '';
            articleFormModal.style.display = 'flex';
        });
    }
    
    function editArticle(id) {
        const article = mockData.articles.find(a => a.id === id);
        if (!article) return;
        
        articleFormTitle.textContent = '编辑文章';
        document.getElementById('article-id').value = article.id;
        document.getElementById('article-title').value = article.title;
        document.getElementById('article-category').value = article.category;
        document.getElementById('article-author').value = article.author;
        document.getElementById('article-content').value = `这是${article.title}的示例内容...`;
        document.getElementById('article-status').value = article.status;
        document.getElementById('article-image').value = 'images/blog1.jpg';
        
        articleFormModal.style.display = 'flex';
    }
    
    if (articleForm) {
        articleForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const id = document.getElementById('article-id').value;
            const title = document.getElementById('article-title').value;
            const category = document.getElementById('article-category').value;
            const author = document.getElementById('article-author').value;
            const content = document.getElementById('article-content').value;
            const status = document.getElementById('article-status').value;
            
            if (id) {
                // 编辑现有文章
                const index = mockData.articles.findIndex(a => a.id === parseInt(id));
                if (index !== -1) {
                    mockData.articles[index].title = title;
                    mockData.articles[index].category = category;
                    mockData.articles[index].author = author;
                    mockData.articles[index].status = status;
                }
            } else {
                // 添加新文章
                const newId = Math.max(...mockData.articles.map(a => a.id)) + 1;
                const newArticle = {
                    id: newId,
                    title,
                    category,
                    author,
                    date: new Date().toISOString().split('T')[0],
                    status
                };
                mockData.articles.push(newArticle);
            }
            
            // 重新加载表格并关闭模态框
            loadArticlesTable();
            articleFormModal.style.display = 'none';
            loadDashboardData(); // 更新统计数据
            
            alert(id ? '文章更新成功！' : '文章添加成功！');
        });
    }
    
    function deleteArticle(id) {
        if (confirm('确定要删除这篇文章吗？此操作不可撤销。')) {
            const index = mockData.articles.findIndex(a => a.id === id);
            if (index !== -1) {
                mockData.articles.splice(index, 1);
                loadArticlesTable();
                loadDashboardData(); // 更新统计数据
                alert('文章删除成功！');
            }
        }
    }
    
    // 7. 产品管理功能
    function loadProductsTable() {
        const tbody = document.getElementById('products-table-body');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        mockData.products.forEach(product => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>¥${product.price.toLocaleString()}</td>
                <td>${product.stock}</td>
                <td>${product.date}</td>
                <td class="actions">
                    <button class="action-btn edit-btn" data-id="${product.id}" data-type="product">编辑</button>
                    <button class="action-btn delete-btn" data-id="${product.id}" data-type="product">删除</button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        // 添加事件监听器
        document.querySelectorAll('.edit-btn[data-type="product"]').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                editProduct(id);
            });
        });
        
        document.querySelectorAll('.delete-btn[data-type="product"]').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                deleteProduct(id);
            });
        });
    }
    
    // 8. 添加/编辑产品
    const addProductBtn = document.getElementById('add-product-btn');
    const productFormModal = document.getElementById('product-form-modal');
    const productForm = document.getElementById('product-form');
    const productFormTitle = document.getElementById('product-form-title');
    
    if (addProductBtn) {
        addProductBtn.addEventListener('click', function() {
            productFormTitle.textContent = '添加新产品';
            productForm.reset();
            document.getElementById('product-id').value = '';
            productFormModal.style.display = 'flex';
        });
    }
    
    function editProduct(id) {
        const product = mockData.products.find(p => p.id === id);
        if (!product) return;
        
        productFormTitle.textContent = '编辑产品';
        document.getElementById('product-id').value = product.id;
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-stock').value = product.stock;
        document.getElementById('product-description').value = `这是${product.name}的产品描述...`;
        document.getElementById('product-features').value = '特点1\n特点2\n特点3';
        document.getElementById('product-image').value = 'images/product1.jpg';
        
        productFormModal.style.display = 'flex';
    }
    
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const id = document.getElementById('product-id').value;
            const name = document.getElementById('product-name').value;
            const category = document.getElementById('product-category').value;
            const price = parseFloat(document.getElementById('product-price').value);
            const stock = parseInt(document.getElementById('product-stock').value) || 0;
            
            if (id) {
                // 编辑现有产品
                const index = mockData.products.findIndex(p => p.id === parseInt(id));
                if (index !== -1) {
                    mockData.products[index].name = name;
                    mockData.products[index].category = category;
                    mockData.products[index].price = price;
                    mockData.products[index].stock = stock;
                }
            } else {
                // 添加新产品
                const newId = Math.max(...mockData.products.map(p => p.id)) + 1;
                const newProduct = {
                    id: newId,
                    name,
                    category,
                    price,
                    stock,
                    date: new Date().toISOString().split('T')[0]
                };
                mockData.products.push(newProduct);
            }
            
            // 重新加载表格并关闭模态框
            loadProductsTable();
            productFormModal.style.display = 'none';
            loadDashboardData(); // 更新统计数据
            
            alert(id ? '产品更新成功！' : '产品添加成功！');
        });
    }
    
    function deleteProduct(id) {
        if (confirm('确定要删除这个产品吗？此操作不可撤销。')) {
            const index = mockData.products.findIndex(p => p.id === id);
            if (index !== -1) {
                mockData.products.splice(index, 1);
                loadProductsTable();
                loadDashboardData(); // 更新统计数据
                alert('产品删除成功！');
            }
        }
    }
    
    // 9. 用户管理功能
    function loadUsersTable() {
        const tbody = document.getElementById('users-table-body');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        mockData.users.forEach(user => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${user.regDate}</td>
                <td>${user.lastLogin}</td>
                <td><span class="status-badge ${user.status}">${getStatusText(user.status)}</span></td>
                <td class="actions">
                    <button class="action-btn edit-btn" data-id="${user.id}" data-type="user">编辑</button>
                    <button class="action-btn delete-btn" data-id="${user.id}" data-type="user">删除</button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        // 用户搜索和过滤
        const userSearch = document.getElementById('user-search');
        const roleFilter = document.getElementById('user-role-filter');
        const statusFilter = document.getElementById('user-status-filter');
        
        function filterUsers() {
            const searchTerm = userSearch.value.toLowerCase();
            const role = roleFilter.value;
            const status = statusFilter.value;
            
            const filteredUsers = mockData.users.filter(user => {
                const matchesSearch = user.username.toLowerCase().includes(searchTerm) || 
                                     user.email.toLowerCase().includes(searchTerm);
                const matchesRole = !role || user.role === role;
                const matchesStatus = !status || user.status === status;
                
                return matchesSearch && matchesRole && matchesStatus;
            });
            
            // 重新渲染表格
            tbody.innerHTML = '';
            filteredUsers.forEach(user => {
                const row = document.createElement('tr');
                
                row.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td>${user.regDate}</td>
                    <td>${user.lastLogin}</td>
                    <td><span class="status-badge ${user.status}">${getStatusText(user.status)}</span></td>
                    <td class="actions">
                        <button class="action-btn edit-btn" data-id="${user.id}" data-type="user">编辑</button>
                        <button class="action-btn delete-btn" data-id="${user.id}" data-type="user">删除</button>
                    </td>
                `;
                
                tbody.appendChild(row);
            });
        }
        
        if (userSearch) userSearch.addEventListener('input', filterUsers);
        if (roleFilter) roleFilter.addEventListener('change', filterUsers);
        if (statusFilter) statusFilter.addEventListener('change', filterUsers);
    }
    
    // 10. 消息管理功能
    function loadMessages() {
        const messagesList = document.querySelector('.messages-list');
        if (!messagesList) return;
        
        messagesList.innerHTML = '';
        
        mockData.messages.forEach(message => {
            const messageItem = document.createElement('div');
            messageItem.className = `message-item ${message.read ? 'read' : 'unread'}`;
            
            messageItem.innerHTML = `
                <div class="message-header">
                    <div class="message-sender">${message.name} &lt;${message.email}&gt;</div>
                    <div class="message-date">${message.date}</div>
                </div>
                <div class="message-subject">${message.subject}</div>
                <div class="message-content">${message.content}</div>
                <div class="message-actions">
                    <button class="reply-btn" data-id="${message.id}">回复</button>
                    <button class="mark-read-btn" data-id="${message.id}">${message.read ? '标记为未读' : '标记为已读'}</button>
                </div>
            `;
            
            messagesList.appendChild(messageItem);
        });
        
        // 消息操作
        document.querySelectorAll('.mark-read-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                toggleMessageRead(id);
            });
        });
        
        document.querySelectorAll('.reply-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                replyToMessage(id);
            });
        });
    }
    
    function toggleMessageRead(id) {
        const message = mockData.messages.find(m => m.id === id);
        if (message) {
            message.read = !message.read;
            loadMessages();
            loadDashboardData(); // 更新未读消息数
        }
    }
    
    function replyToMessage(id) {
        const message = mockData.messages.find(m => m.id === id);
        if (message) {
            alert(`回复给: ${message.email}\n主题: Re: ${message.subject}\n\n回复功能需要后端支持，这里仅做演示。`);
        }
    }
    
    // 11. 系统设置
    const settingsForm = document.getElementById('settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 在实际应用中，这里应该发送AJAX请求保存设置
            alert('系统设置已保存！');
        });
        
        // 恢复默认设置
        const resetBtn = document.querySelector('.reset-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', function() {
                if (confirm('确定要恢复默认设置吗？所有自定义设置将被重置。')) {
                    settingsForm.reset();
                    alert('已恢复默认设置！');
                }
            });
        }
    }
    
    // 辅助函数
    function getStatusText(status) {
        const statusMap = {
            'published': '已发布',
            'draft': '草稿',
            'pending': '待审核',
            'active': '活跃',
            'inactive': '未激活',
            'banned': '已禁用'
        };
        return statusMap[status] || status;
    }
    
    // 12. 模态框关闭按钮
    const closeModalButtons = document.querySelectorAll('.close-modal, .cancel-btn');
    closeModalButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(e) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
});