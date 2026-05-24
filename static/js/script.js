/**
 * Smart Cargo Loading Optimizer - Frontend JavaScript
 * 
 * This file contains all client-side JavaScript functionality for:
 * - Form handling and validation
 * - API communication with backend
 * - Data visualization and charts
 * - User interface interactions
 * - Error handling and notifications
 */

// Global state management
const appState = {
    items: [],              // Array of cargo items
    currentCapacity: 0,     // Current truck capacity
    charts: {},             // Chart.js instances
    optimizationResult: null, // Last optimization result
    isOptimizing: false     // Optimization in progress flag
};

/**
 * Initialize application on DOM ready
 * Sets up event listeners and initializes UI
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cargo Optimizer application initialized');
    
    // Update UI state
    updateItemsList();
    
    // Add keyboard event listener for quick add
    document.getElementById('itemValue').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addItem();
        }
    });
});

/**
 * Add a new cargo item to the list
 * Validates input data and adds to application state
 */
function addItem() {
    // Get input values from form fields
    const nameInput = document.getElementById('itemName');
    const weightInput = document.getElementById('itemWeight');
    const valueInput = document.getElementById('itemValue');
    
    // Extract and trim values
    const name = nameInput.value.trim();
    const weightStr = weightInput.value.trim();
    const valueStr = valueInput.value.trim();
    
    // Validate item name
    if (!name || name.length === 0) {
        showAlert('Please enter an item name', 'warning');
        nameInput.focus();
        return;
    }
    
    if (name.length > 100) {
        showAlert('Item name must be less than 100 characters', 'warning');
        return;
    }
    
    // Parse and validate weight
    const weight = parseFloat(weightStr);
    if (isNaN(weight) || !isFinite(weight)) {
        showAlert('Weight must be a valid number', 'warning');
        weightInput.focus();
        return;
    }
    
    if (weight <= 0) {
        showAlert('Weight must be greater than 0', 'warning');
        weightInput.focus();
        return;
    }
    
    // Parse and validate value
    const value = parseFloat(valueStr);
    if (isNaN(value) || !isFinite(value)) {
        showAlert('Value must be a valid number', 'warning');
        valueInput.focus();
        return;
    }
    
    if (value <= 0) {
        showAlert('Value must be greater than 0', 'warning');
        valueInput.focus();
        return;
    }
    
    // Validate max items constraint
    if (appState.items.length >= 20) {
        showAlert('Maximum 20 items allowed', 'warning');
        return;
    }
    
    // Create item object with unique identifier
    const item = {
        name: name,
        weight: Number(weight.toFixed(2)),  // Round to 2 decimals
        value: Number(value.toFixed(2)),    // Round to 2 decimals
        id: Date.now()                      // Unique ID based on timestamp
    };
    
    // Add to application state
    appState.items.push(item);
    
    // Update UI
    updateItemsList();
    clearItemInputs();
    
    // Show success feedback
    showAlert(`Added "${item.name}" (${item.weight} units, $${item.value})`, 'success');
    
    // Focus on name field for next item
    nameInput.focus();
}

/**
 * Remove item from cargo list
 * @param {number} itemId - Unique identifier of item to remove
 */
function removeItem(itemId) {
    // Find item by ID
    const item = appState.items.find(i => i.id === itemId);
    if (!item) {
        showAlert('Item not found', 'error');
        return;
    }
    
    // Remove from state
    appState.items = appState.items.filter(i => i.id !== itemId);
    
    // Update UI
    updateItemsList();
    showAlert(`Removed "${item.name}"`, 'info');
}

/**
 * Update the items list display in the UI
 * Renders all items or empty state
 */
function updateItemsList() {
    const container = document.getElementById('itemsContainer');
    const countBadge = document.getElementById('itemCount');
    
    // Update count badge
    countBadge.textContent = appState.items.length;
    
    // Handle empty state
    if (appState.items.length === 0) {
        container.innerHTML = `
            <div class="text-muted text-center py-4">
                <i class="fas fa-inbox text-secondary fa-2x mb-2"></i>
                <p class="mb-0">No items added yet</p>
            </div>
        `;
        return;
    }
    
    // Render items list
    container.innerHTML = appState.items.map(item => {
        // Calculate value/weight ratio for display
        const ratio = (item.value / item.weight).toFixed(2);
        
        return `
            <div class="list-group-item d-flex justify-content-between align-items-center">
                <div class="flex-grow-1">
                    <div class="d-flex align-items-center gap-2">
                        <h6 class="mb-0">${escapeHtml(item.name)}</h6>
                        <span class="badge bg-light text-dark">#${item.id}</span>
                    </div>
                    <small class="text-muted d-block mt-1">
                        <i class="fas fa-weight me-1"></i>${item.weight} units | 
                        <i class="fas fa-dollar-sign me-1"></i>${item.value} | 
                        <i class="fas fa-chart-line me-1"></i>$${ratio}/unit
                    </small>
                </div>
                <button 
                    class="btn btn-sm btn-outline-danger rounded-circle ms-2"
                    onclick="removeItem(${item.id})"
                    title="Remove item"
                    aria-label="Remove ${escapeHtml(item.name)}"
                >
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
}

/**
 * Clear item input form fields
 */
function clearItemInputs() {
    document.getElementById('itemName').value = '';
    document.getElementById('itemWeight').value = '';
    document.getElementById('itemValue').value = '';
}

/**
 * Load sample data for demonstration
 */
async function loadSampleData() {
    try {
        // Show loading state
        const btn = event.target;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Loading...';
        
        // Fetch sample data from backend
        const response = await fetch('/sample-data');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Load items with unique IDs
        appState.items = data.items.map((item, index) => ({
            ...item,
            weight: Number(item.weight),
            value: Number(item.value),
            id: Date.now() + index
        }));
        
        // Load capacity
        document.getElementById('capacityInput').value = data.capacity;
        
        // Update UI
        updateItemsList();
        showAlert('Sample data loaded successfully!', 'success');
        
    } catch (error) {
        console.error('Error loading sample data:', error);
        showAlert('Failed to load sample data: ' + error.message, 'danger');
    } finally {
        // Reset button state
        const btn = event.target;
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-download me-2"></i>Load Sample Data';
    }
}

/**
 * Clear all items and reset form
 */
function clearAll() {
    // Check if there's anything to clear
    if (appState.items.length === 0 && !document.getElementById('capacityInput').value) {
        showAlert('Nothing to clear', 'info');
        return;
    }
    
    // Confirm action
    if (!confirm('Are you sure you want to clear all items and capacity? This cannot be undone.')) {
        return;
    }
    
    // Reset state
    appState.items = [];
    appState.optimizationResult = null;
    document.getElementById('capacityInput').value = '';
    
    // Update UI
    updateItemsList();
    clearItemInputs();
    hideResults();
    
    showAlert('All data cleared', 'info');
}

/**
 * Optimize cargo loading
 * Sends data to backend and displays results
 */
async function optimizeCargo() {
    // Prevent duplicate submissions
    if (appState.isOptimizing) {
        showAlert('Optimization already in progress...', 'info');
        return;
    }
    
    // Validate capacity
    const capacityInput = document.getElementById('capacityInput');
    const capacity = parseFloat(capacityInput.value);
    
    if (isNaN(capacity) || !isFinite(capacity)) {
        showAlert('Please enter a valid truck capacity', 'warning');
        capacityInput.focus();
        return;
    }
    
    if (capacity <= 0) {
        showAlert('Capacity must be greater than 0', 'warning');
        capacityInput.focus();
        return;
    }
    
    // Validate items list
    if (appState.items.length === 0) {
        showAlert('Please add at least one item before optimizing', 'warning');
        return;
    }
    
    // Validate capacity reasonableness
    const totalWeight = appState.items.reduce((sum, item) => sum + item.weight, 0);
    if (capacity > totalWeight * 10) {
        console.warn('Warning: Capacity is much larger than total item weight');
    }
    
    // Update app state and show loading
    appState.isOptimizing = true;
    showLoading(true);
    
    try {
        // Prepare request payload
        const requestPayload = {
            items: appState.items,
            capacity: capacity
        };
        
        console.log('Sending optimization request:', requestPayload);
        
        // Send POST request to backend
        const response = await fetch('/optimize', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(requestPayload)
        });
        
        const responseData = await response.json();
        
        if (!response.ok) {
            throw new Error(responseData.error || 'Optimization failed');
        }
        
        if (!responseData.success) {
            throw new Error(responseData.error || 'Unknown error occurred');
        }
        
        // Store result and display
        appState.optimizationResult = responseData.result;
        displayResults(responseData.result, responseData.chart_data);
        showAlert('✓ Optimization completed successfully!', 'success');
        
    } catch (error) {
        console.error('Optimization error:', error);
        showAlert('Optimization failed: ' + error.message, 'danger');
    } finally {
        appState.isOptimizing = false;
        showLoading(false);
    }
}

/**
 * Display optimization results in the UI
 * @param {Object} result - Optimization result from backend
 * @param {Object} chartData - Chart data for visualization
 */
function displayResults(result, chartData) {
    // Update stat cards with result values
    document.getElementById('totalProfit').textContent = result.total_profit.toFixed(2);
    document.getElementById('usedCapacity').textContent = result.used_capacity.toFixed(2);
    document.getElementById('totalCapacity').textContent = result.capacity.toFixed(2);
    document.getElementById('remainingCapacity').textContent = result.remaining_capacity.toFixed(2);
    document.getElementById('efficiency').textContent = result.efficiency.toFixed(2);
    
    // Populate results table
    const tableBody = document.getElementById('resultsTable');
    tableBody.innerHTML = result.selected_items.map((item, index) => `
        <tr class="align-middle">
            <td class="fw-bold">${escapeHtml(item.name)}</td>
            <td>
                <div class="d-flex align-items-center gap-2">
                    <div class="progress flex-grow-1" style="height: 5px;">
                        <div 
                            class="progress-bar bg-success" 
                            style="width: ${item.fraction * 100}%"
                            role="progressbar"
                        ></div>
                    </div>
                    <span class="badge bg-info">${(item.fraction * 100).toFixed(1)}%</span>
                </div>
            </td>
            <td>
                <span class="badge bg-light text-dark">${item.actual_weight.toFixed(2)}</span>
            </td>
            <td class="text-success fw-bold">$${item.actual_value.toFixed(2)}</td>
            <td>
                <span class="badge bg-primary">$${item.ratio.toFixed(2)}</span>
            </td>
        </tr>
    `).join('');
    
    // Update charts with new data
    updateCharts(chartData);
    
    // Show results section
    showResults();
    
    // Scroll to results
    setTimeout(() => {
        document.getElementById('resultsContainer').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }, 300);
}

/**
 * Update or create visualization charts
 * @param {Object} chartData - Chart.js compatible data
 */
function updateCharts(chartData) {
    // Destroy existing chart instances to prevent memory leaks
    Object.values(appState.charts).forEach(chart => {
        if (chart && typeof chart.destroy === 'function') {
            try {
                chart.destroy();
            } catch (e) {
                console.warn('Error destroying chart:', e);
            }
        }
    });
    
    appState.charts = {};
    
    // Chart configuration defaults
    const chartDefaults = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                labels: {
                    font: {
                        family: "'Poppins', sans-serif",
                        size: 12,
                        weight: '600'
                    },
                    padding: 15,
                    color: '#333'
                }
            }
        }
    };
    
    try {
        // Create Profit Distribution Pie Chart
        const profitCtx = document.getElementById('profitChart');
        if (profitCtx) {
            appState.charts.profit = new Chart(profitCtx, {
                type: 'doughnut',
                data: chartData.profit_pie,
                options: {
                    ...chartDefaults,
                    plugins: {
                        ...chartDefaults.plugins,
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = ((context.parsed / total) * 100).toFixed(1);
                                    return `$${context.parsed.toFixed(2)} (${percentage}%)`;
                                }
                            }
                        }
                    }
                }
            });
        }
        
        // Create Capacity Usage Bar Chart
        const capacityCtx = document.getElementById('capacityChart');
        if (capacityCtx) {
            appState.charts.capacity = new Chart(capacityCtx, {
                type: 'bar',
                data: chartData.capacity_bar,
                options: {
                    indexAxis: 'y',
                    ...chartDefaults,
                    plugins: {
                        ...chartDefaults.plugins,
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        x: {
                            beginAtZero: true,
                            ticks: {
                                color: '#777'
                            },
                            grid: {
                                color: '#E0E0E0'
                            }
                        },
                        y: {
                            ticks: {
                                color: '#777'
                            }
                        }
                    }
                }
            });
        }
        
        console.log('Charts created successfully');
        
    } catch (error) {
        console.error('Error creating charts:', error);
        showAlert('Error creating visualization charts', 'warning');
    }
}

/**
 * Show or hide loading spinner
 * @param {boolean} show - Whether to show the spinner
 */
function showLoading(show) {
    const spinner = document.getElementById('loadingSpinner');
    if (show) {
        spinner.style.display = 'block';
        spinner.style.animation = 'fadeInUp 0.3s ease-out';
    } else {
        spinner.style.display = 'none';
    }
}

/**
 * Show results section and hide empty state
 */
function showResults() {
    document.getElementById('resultsContainer').style.display = 'block';
    document.getElementById('emptyState').style.display = 'none';
}

/**
 * Hide results section and show empty state
 */
function hideResults() {
    document.getElementById('resultsContainer').style.display = 'none';
    document.getElementById('emptyState').style.display = 'block';
}

/**
 * Display alert notification
 * @param {string} message - Alert message text
 * @param {string} type - Alert type (success, warning, danger, info)
 * @param {number} duration - Auto-dismiss duration in milliseconds
 */
function showAlert(message, type = 'info', duration = 4000) {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alert.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 1050;
        min-width: 300px;
        max-width: 500px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    // Set icon based on type
    const iconMap = {
        success: 'fa-check-circle',
        warning: 'fa-exclamation-circle',
        danger: 'fa-times-circle',
        info: 'fa-info-circle'
    };
    
    const icon = iconMap[type] || 'fa-info-circle';
    
    alert.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Add to page
    document.body.appendChild(alert);
    
    // Auto-dismiss
    const timeout = setTimeout(() => {
        if (alert.parentElement) {
            alert.remove();
        }
    }, duration);
    
    // Remove timeout if manually dismissed
    alert.addEventListener('close.bs.alert', () => {
        clearTimeout(timeout);
    });
}

/**
 * Escape HTML characters to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Export results to CSV
 */
function exportToCSV() {
    if (!appState.optimizationResult) {
        showAlert('No results to export', 'warning');
        return;
    }
    
    const result = appState.optimizationResult;
    const items = result.selected_items;
    
    // Create CSV content
    let csv = 'Smart Cargo Loading Optimization Results\n\n';
    csv += 'Summary\n';
    csv += `Total Profit: $${result.total_profit}\n`;
    csv += `Total Weight: ${result.total_weight}/${result.capacity} units\n`;
    csv += `Remaining Capacity: ${result.remaining_capacity}\n`;
    csv += `Efficiency: $${result.efficiency} per unit\n\n`;
    
    csv += 'Selected Items\n';
    csv += 'Item Name,Fraction (%),Weight (units),Profit ($),Ratio ($/unit)\n';
    
    items.forEach(item => {
        csv += `"${item.name}",${(item.fraction * 100).toFixed(1)},${item.actual_weight.toFixed(2)},${item.actual_value.toFixed(2)},${item.ratio.toFixed(2)}\n`;
    });
    
    // Create download link
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cargo_optimization_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
    
    showAlert('Results exported to CSV', 'success');
}

// Log when script loads
console.log('Cargo Optimizer JavaScript loaded');
