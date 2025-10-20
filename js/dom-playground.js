// ===== DOM Manipulation Playground =====

// DOM Selectors Demonstrations
function selectById() {
    const element = document.getElementById('special-item');
    clearSelections();
    element.classList.add('selected');
    
    const output = `Selected element with ID 'special-item'
Element content: "${element.textContent}"
Element ID: "${element.id}"`;
    
    document.getElementById('selectors-output').textContent = output;
}

function selectByClass() {
    const elements = document.getElementsByClassName('highlight');
    clearSelections();
    
    let output = `Selected elements with class 'highlight'\n`;
    output += `Found ${elements.length} element(s):\n`;
    
    for (let element of elements) {
        element.classList.add('selected');
        output += `- "${element.textContent}"\n`;
    }
    
    document.getElementById('selectors-output').textContent = output;
}

function selectByQuery() {
    const element = document.querySelector('.item');
    clearSelections();
    element.classList.add('selected');
    
    const output = `Selected first element with querySelector('.item')
Element: "${element.textContent}"`;
    
    document.getElementById('selectors-output').textContent = output;
}

function selectAllItems() {
    const elements = document.querySelectorAll('.item');
    clearSelections();
    
    let output = `Selected all elements with querySelectorAll('.item')\n`;
    output += `Found ${elements.length} elements:\n`;
    
    elements.forEach((element, index) => {
        element.classList.add('selected');
        output += `${index + 1}. "${element.textContent}"\n`;
    });
    
    document.getElementById('selectors-output').textContent = output;
}

function clearSelections() {
    const elements = document.querySelectorAll('.demo-element');
    elements.forEach(element => element.classList.remove('selected'));
}

// DOM Manipulation Demonstrations
function changeContent() {
    const element = document.getElementById('target-element');
    const originalContent = element.textContent;
    
    element.textContent = 'Content Changed Successfully!';
    element.style.cursor = 'pointer';
    
    const output = `DOM Manipulation: Changed Content
Original: "${originalContent}"
New: "${element.textContent}"`;
    
    document.getElementById('manipulation-output').textContent = output;
}

function changeStyle() {
    const element = document.getElementById('target-element');
    
    element.style.backgroundColor = '#e53e3e';
    element.style.color = 'white';
    element.style.transform = 'rotate(5deg)';
    element.style.fontWeight = 'bold';
    element.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    
    const output = `DOM Manipulation: Changed Styles
- Background: Red
- Color: White
- Transform: Rotated
- Font: Bold
- Shadow: Added`;
    
    document.getElementById('manipulation-output').textContent = output;
}

function addNewElement() {
    const container = document.getElementById('manipulation-demo');
    const newElement = document.createElement('div');
    
    newElement.className = 'demo-box';
    newElement.textContent = 'Newly Added Element';
    newElement.style.background = '#38a169';
    
    container.appendChild(newElement);
    
    const output = `DOM Manipulation: Added New Element
Element created with createElement()
Element added with appendChild()
New element has green background`;
    
    document.getElementById('manipulation-output').textContent = output;
}

function removeElement() {
    const container = document.getElementById('manipulation-demo');
    const elements = container.getElementsByClassName('demo-box');
    
    if (elements.length > 1) {
        const removedElement = elements[elements.length - 1];
        container.removeChild(removedElement);
        
        const output = `DOM Manipulation: Removed Element
Removed: "${removedElement.textContent}"`;
        
        document.getElementById('manipulation-output').textContent = output;
    } else {
        document.getElementById('manipulation-output').textContent = 'Cannot remove the last element!';
    }
}

function resetManipulation() {
    const container = document.getElementById('manipulation-demo');
    const originalElement = document.getElementById('target-element');
    
    // Clear container and re-add original element
    container.innerHTML = '';
    container.appendChild(originalElement);
    
    // Reset original element styles
    originalElement.textContent = 'Original Content';
    originalElement.style = '';
    originalElement.className = 'demo-box';
    
    document.getElementById('manipulation-output').textContent = 'DOM Manipulation: Reset to original state';
}

// DOM Events Demonstrations
let clickCount = 0;

function initializeEvents() {
    // Click Event
    const clickArea = document.getElementById('click-area');
    clickArea.addEventListener('click', handleClick);
    
    // Keyboard Event
    const keyboardInput = document.getElementById('keyboard-input');
    keyboardInput.addEventListener('keydown', handleKeyDown);
    keyboardInput.addEventListener('keyup', handleKeyUp);
    
    // Mouse Events
    const mouseArea = document.getElementById('mouse-area');
    mouseArea.addEventListener('mouseenter', handleMouseEnter);
    mouseArea.addEventListener('mouseleave', handleMouseLeave);
}

// Event Handler Functions (Callbacks)
function handleClick(event) {
    clickCount++;
    document.getElementById('click-count').textContent = clickCount;
    
    const output = `Click Event Detected!
Target: ${event.target.textContent}
Click Count: ${clickCount}
Timestamp: ${new Date().toLocaleTimeString()}`;
    
    document.getElementById('events-output').textContent = output;
    
    // Visual feedback
    event.target.style.transform = 'scale(0.95)';
    setTimeout(() => {
        event.target.style.transform = 'scale(1)';
    }, 150);
}

function handleKeyDown(event) {
    const output = `Key Down: "${event.key}"
Key Code: ${event.keyCode}
Ctrl Key: ${event.ctrlKey}
Shift Key: ${event.shiftKey}`;
    
    document.getElementById('events-output').textContent = output;
}

function handleKeyUp(event) {
    document.getElementById('last-key').textContent = event.key;
}

function handleMouseEnter(event) {
    document.getElementById('mouse-status').textContent = 'In';
    event.target.style.transform = 'scale(1.1)';
    event.target.style.background = '#d53f8c';
}

function handleMouseLeave(event) {
    document.getElementById('mouse-status').textContent = 'Out';
    event.target.style.transform = 'scale(1)';
    event.target.style.background = '';
}

// Callback Functions Demonstrations
function startProcess() {
    const output = document.getElementById('callbacks-output');
    output.textContent = 'Starting process...';
    
    // Using callbacks for sequential execution
    executeStep1(function() {
        executeStep2(function() {
            executeStep3(function() {
                output.textContent += '\nAll steps completed successfully!';
            });
        });
    });
}

function executeStep1(callback) {
    const step1 = document.getElementById('process-1');
    step1.textContent = 'Step 1: Processing...';
    step1.className = 'process-box active';
    
    setTimeout(() => {
        step1.textContent = 'Step 1: Completed ✓';
        step1.className = 'process-box completed';
        document.getElementById('callbacks-output').textContent += '\nStep 1 finished';
        callback();
    }, 1000);
}

function executeStep2(callback) {
    const step2 = document.getElementById('process-2');
    step2.textContent = 'Step 2: Processing...';
    step2.className = 'process-box active';
    
    setTimeout(() => {
        step2.textContent = 'Step 2: Completed ✓';
        step2.className = 'process-box completed';
        document.getElementById('callbacks-output').textContent += '\nStep 2 finished';
        callback();
    }, 1500);
}

function executeStep3(callback) {
    const step3 = document.getElementById('process-3');
    step3.textContent = 'Step 3: Processing...';
    step3.className = 'process-box active';
    
    setTimeout(() => {
        step3.textContent = 'Step 3: Completed ✓';
        step3.className = 'process-box completed';
        document.getElementById('callbacks-output').textContent += '\nStep 3 finished';
        callback();
    }, 1000);
}

function simulateAsync() {
    const output = document.getElementById('callbacks-output');
    output.textContent = 'Simulating asynchronous operation...';
    
    // Callback for async operation
    simulateApiCall(function(result) {
        output.textContent += `\nAsync operation completed: ${result}`;
    });
}

function simulateApiCall(callback) {
    setTimeout(() => {
        const responses = [
            'Data fetched successfully!',
            'User profile updated!',
            'Payment processed!'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        callback(randomResponse);
    }, 2000);
}

function chainCallbacks() {
    const output = document.getElementById('callbacks-output');
    output.textContent = 'Starting callback chain...';
    
    // Demonstrating callback hell and solution
    firstCallback(function(result1) {
        output.textContent += `\n ${result1}`;
        secondCallback(function(result2) {
            output.textContent += `\n ${result2}`;
            thirdCallback(function(result3) {
                output.textContent += `\n ${result3}`;
                output.textContent += '\n Callback chain completed!';
            });
        });
    });
}

function firstCallback(callback) {
    setTimeout(() => {
        callback('First callback executed');
    }, 500);
}

function secondCallback(callback) {
    setTimeout(() => {
        callback('Second callback executed');
    }, 500);
}

function thirdCallback(callback) {
    setTimeout(() => {
        callback('Third callback executed');
    }, 500);
}

// Form Handling with All Concepts
function initializeForm() {
    const form = document.getElementById('user-form');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    
    // Real-time validation with callbacks
    usernameInput.addEventListener('input', function() {
        validateUsername(this.value, function(isValid, message) {
            displayFeedback('username-feedback', isValid, message);
        });
    });
    
    emailInput.addEventListener('input', function() {
        validateEmail(this.value, function(isValid, message) {
            displayFeedback('email-feedback', isValid, message);
        });
    });
    
    // Form submission with callback
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        handleFormSubmit(this, function(success, data) {
            displayFormResult(success, data);
        });
    });
}

// Validation Callbacks
function validateUsername(username, callback) {
    setTimeout(() => {
        if (username.length < 3) {
            callback(false, 'Username must be at least 3 characters');
        } else if (username.length > 20) {
            callback(false, 'Username must be less than 20 characters');
        } else {
            callback(true, 'Username is valid ✓');
        }
    }, 300);
}

function validateEmail(email, callback) {
    setTimeout(() => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            callback(false, 'Email is required');
        } else if (!emailRegex.test(email)) {
            callback(false, 'Please enter a valid email');
        } else {
            callback(true, 'Email is valid ✓');
        }
    }, 300);
}

function displayFeedback(elementId, isValid, message) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.className = `feedback ${isValid ? 'valid' : 'invalid'}`;
}

function handleFormSubmit(form, callback) {
    const formData = new FormData(form);
    const data = {
        username: formData.get('username') || document.getElementById('username').value,
        email: formData.get('email') || document.getElementById('email').value,
        color: document.getElementById('color').value
    };
    
    // Simulate form processing with callback
    setTimeout(() => {
        const success = data.username && data.email;
        callback(success, data);
    }, 1000);
}

function displayFormResult(success, data) {
    const output = document.getElementById('form-output');
    
    if (success) {
        output.textContent = ` Form Submitted Successfully!
        
 Submitted Data:
• Username: ${data.username}
• Email: ${data.email}
• Favorite Color: ${data.color}

 The page background will change to your favorite color!`;
        
        // Change background color based on user's choice
        document.body.style.background = `linear-gradient(135deg, ${data.color} 0%, #764ba2 100%)`;
        
        // Reset after 3 seconds
        setTimeout(() => {
            document.body.style.background = '';
        }, 3000);
    } else {
        output.textContent = 'Please fill in all required fields correctly.';
    }
}

// Initialize the playground when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeEvents();
    initializeForm();
    
    // Display welcome message
    document.getElementById('selectors-output').textContent = 
        ' Click the buttons above to demonstrate DOM Selectors!';
    document.getElementById('manipulation-output').textContent = 
        ' Click the buttons to manipulate DOM elements!';
    document.getElementById('events-output').textContent = 
        ' Click, type, or hover to see events in action!';
    document.getElementById('callbacks-output').textContent = 
        ' Click buttons to see callback functions working!';
    document.getElementById('form-output').textContent = 
        ' Fill out the form to see all concepts working together!';
});