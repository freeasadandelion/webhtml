// 表单验证

document.addEventListener('DOMContentLoaded', function() {
    // 联系表单验证
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // 表单验证通过，模拟提交成功
                showSuccessMessage();
            }
        });
        
        // 实时验证
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearError(this);
            });
        });
    }
    
    // 表单验证函数
    function validateContactForm() {
        let isValid = true;
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        // 验证姓名
        if (!validateRequired(name.value)) {
            showError(name, '请输入姓名');
            isValid = false;
        } else if (name.value.length < 2) {
            showError(name, '姓名至少2个字符');
            isValid = false;
        }
        
        // 验证邮箱
        if (!validateRequired(email.value)) {
            showError(email, '请输入邮箱地址');
            isValid = false;
        } else if (!validateEmail(email.value)) {
            showError(email, '请输入有效的邮箱地址');
            isValid = false;
        }
        
        // 验证电话（可选）
        if (phone.value && !validatePhone(phone.value)) {
            showError(phone, '请输入有效的电话号码');
            isValid = false;
        }
        
        // 验证主题
        if (!validateRequired(subject.value)) {
            showError(subject, '请选择主题');
            isValid = false;
        }
        
        // 验证消息内容
        if (!validateRequired(message.value)) {
            showError(message, '请输入消息内容');
            isValid = false;
        } else if (message.value.length < 10) {
            showError(message, '消息内容至少10个字符');
            isValid = false;
        }
        
        return isValid;
    }
    
    // 单个字段验证
    function validateField(field) {
        const value = field.value.trim();
        const fieldId = field.id;
        
        switch (fieldId) {
            case 'name':
                if (!validateRequired(value)) {
                    showError(field, '请输入姓名');
                    return false;
                } else if (value.length < 2) {
                    showError(field, '姓名至少2个字符');
                    return false;
                }
                break;
                
            case 'email':
                if (!validateRequired(value)) {
                    showError(field, '请输入邮箱地址');
                    return false;
                } else if (!validateEmail(value)) {
                    showError(field, '请输入有效的邮箱地址');
                    return false;
                }
                break;
                
            case 'phone':
                if (value && !validatePhone(value)) {
                    showError(field, '请输入有效的电话号码');
                    return false;
                }
                break;
                
            case 'subject':
                if (!validateRequired(value)) {
                    showError(field, '请选择主题');
                    return false;
                }
                break;
                
            case 'message':
                if (!validateRequired(value)) {
                    showError(field, '请输入消息内容');
                    return false;
                } else if (value.length < 10) {
                    showError(field, '消息内容至少10个字符');
                    return false;
                }
                break;
        }
        
        clearError(field);
        return true;
    }
    
    // 显示成功消息
    function showSuccessMessage() {
        const contactForm = document.getElementById('contact-form');
        const successMessage = document.getElementById('success-message');
        
        if (contactForm && successMessage) {
            contactForm.style.display = 'none';
            successMessage.style.display = 'block';
        }
    }
    
    // 发送新消息
    const newMessageBtn = document.getElementById('new-message');
    if (newMessageBtn) {
        newMessageBtn.addEventListener('click', function() {
            const contactForm = document.getElementById('contact-form');
            const successMessage = document.getElementById('success-message');
            
            if (contactForm && successMessage) {
                contactForm.reset();
                contactForm.style.display = 'block';
                successMessage.style.display = 'none';
                
                // 清除所有错误消息
                const errorMessages = document.querySelectorAll('.error-message');
                errorMessages.forEach(error => error.textContent = '');
            }
        });
    }
    
    // 验证函数
    function validateRequired(value) {
        return value.trim() !== '';
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function validatePhone(phone) {
        const re = /^[\d\s\-\+\(\)]{7,20}$/;
        return re.test(phone);
    }
    
    // 显示错误
    function showError(field, message) {
        const fieldId = field.id;
        const errorElement = document.getElementById(`${fieldId}-error`);
        
        if (errorElement) {
            errorElement.textContent = message;
            field.style.borderColor = '#ff6b6b';
        }
    }
    
    // 清除错误
    function clearError(field) {
        const fieldId = field.id;
        const errorElement = document.getElementById(`${fieldId}-error`);
        
        if (errorElement) {
            errorElement.textContent = '';
            field.style.borderColor = '';
        }
    }
});