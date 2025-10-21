// Chart.js Configurations for HubSpot Mock-up Dashboards

// Chart.js default configuration
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#7c98b6';
Chart.defaults.plugins.legend.display = true;
Chart.defaults.plugins.legend.position = 'bottom';

// Color palette matching HubSpot branding
const colors = {
    primary: '#ff7a59',
    secondary: '#33475b',
    success: '#00a886',
    warning: '#f2c94c',
    danger: '#f2545b',
    info: '#0091ae',
    purple: '#7c3aed',
    teal: '#14b8a6',
    gray: '#cbd6e2'
};

// Helper function to create gradient
function createGradient(ctx, color1, color2) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);
    return gradient;
}

// ====================
// LEADERSHIP DASHBOARD CHARTS
// ====================

// 1. Deal Stage Breakdown (Horizontal Bar Chart)
function createDealStageChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Lead', 'Qualified', 'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost'],
            datasets: [{
                label: 'Number of Deals',
                data: [45, 32, 18, 12, 8, 15],
                backgroundColor: [
                    colors.info,
                    colors.primary,
                    colors.warning,
                    colors.purple,
                    colors.success,
                    colors.danger
                ],
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#33475b',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    borderColor: '#cbd6e2',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        font: { size: 12 }
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

// 2. Gross Profit - Technical (Line Chart with Area)
function createTechnicalGPChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(0, 145, 174, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 145, 174, 0)');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Technical GP ($)',
                data: [42000, 48000, 45000, 52000, 58000, 61000, 65000, 68000, 72000, 75000, 78000, 82000],
                borderColor: colors.info,
                backgroundColor: gradient,
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: '#fff',
                pointBorderColor: colors.info,
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#33475b',
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return '$' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'K';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 3. Gross Profit - Delivery (Line Chart with Area)
function createDeliveryGPChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(255, 122, 89, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 122, 89, 0)');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Delivery GP ($)',
                data: [38000, 42000, 44000, 47000, 51000, 54000, 56000, 59000, 62000, 64000, 67000, 70000],
                borderColor: colors.primary,
                backgroundColor: gradient,
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: '#fff',
                pointBorderColor: colors.primary,
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#33475b',
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return '$' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'K';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 4. Sales Won Conversion Over Time
function createConversionTrendChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
            datasets: [{
                label: 'Conversion Rate (%)',
                data: [18.5, 20.2, 19.8, 21.5, 22.1, 23.5, 22.8, 24.2],
                borderColor: colors.success,
                backgroundColor: colors.success + '20',
                tension: 0.3,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#fff',
                pointBorderColor: colors.success,
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 30,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ====================
// REPORTING DASHBOARD CHARTS
// ====================

// 5. Conversion Funnel (Alternative - Horizontal Bar)
function createConversionFunnelChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Leads (100%)', 'Qualified (75%)', 'Proposal (45%)', 'Negotiation (30%)', 'Won (23%)'],
            datasets: [{
                label: 'Conversion Count',
                data: [250, 187, 112, 75, 58],
                backgroundColor: [
                    colors.info,
                    colors.primary,
                    colors.warning,
                    colors.purple,
                    colors.success
                ],
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = 250;
                            const value = context.parsed.x;
                            const percent = ((value / total) * 100).toFixed(1);
                            return `${value} deals (${percent}% of leads)`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    }
                },
                y: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 6. Pipeline Value by Stage (Stacked Bar)
function createPipelineValueChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [
                {
                    label: 'Qualified',
                    data: [420000, 480000, 520000, 580000],
                    backgroundColor: colors.info,
                    borderRadius: 6
                },
                {
                    label: 'Proposal',
                    data: [280000, 320000, 350000, 390000],
                    backgroundColor: colors.primary,
                    borderRadius: 6
                },
                {
                    label: 'Negotiation',
                    data: [180000, 210000, 240000, 270000],
                    backgroundColor: colors.warning,
                    borderRadius: 6
                },
                {
                    label: 'Won',
                    data: [150000, 180000, 210000, 245000],
                    backgroundColor: colors.success,
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                    grid: {
                        display: false
                    }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'K';
                        }
                    }
                }
            }
        }
    });
}

// 7. Sales Activity Chart
function createSalesActivityChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
            datasets: [
                {
                    label: 'Calls',
                    data: [110, 125, 118, 130, 127, 135, 142, 138],
                    borderColor: colors.primary,
                    backgroundColor: colors.primary + '20',
                    tension: 0.3,
                    fill: false,
                    pointRadius: 4,
                    pointHoverRadius: 6
                },
                {
                    label: 'Emails',
                    data: [480, 520, 510, 550, 540, 570, 590, 580],
                    borderColor: colors.info,
                    backgroundColor: colors.info + '20',
                    tension: 0.3,
                    fill: false,
                    pointRadius: 4,
                    pointHoverRadius: 6
                },
                {
                    label: 'Meetings',
                    data: [18, 22, 20, 25, 23, 27, 26, 29],
                    borderColor: colors.success,
                    backgroundColor: colors.success + '20',
                    tension: 0.3,
                    fill: false,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 8. Deal Size Distribution (Doughnut Chart)
function createDealSizeChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['< $10K', '$10K - $50K', '$50K - $100K', '$100K+'],
            datasets: [{
                data: [35, 45, 15, 5],
                backgroundColor: [
                    colors.info,
                    colors.primary,
                    colors.warning,
                    colors.success
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });
}

// 9. Monthly Revenue Trend
function createRevenueTrendChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(0, 168, 134, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 168, 134, 0)');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Revenue ($)',
                data: [120000, 135000, 142000, 158000, 175000, 192000, 210000, 225000, 238000, 252000, 268000, 285000],
                borderColor: colors.success,
                backgroundColor: gradient,
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#fff',
                pointBorderColor: colors.success,
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '$' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'K';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Initialize all charts when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Store chart instances for later reference
    window.dashboardCharts = {};
});

// 10. Weighted Pipeline Chart
function createWeightedPipeChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
    gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Weighted Pipeline ($)',
                data: [380000, 420000, 410000, 450000, 487000, 510000, 530000, 550000, 575000, 590000, 610000, 630000],
                borderColor: colors.purple,
                backgroundColor: gradient,
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: '#fff',
                pointBorderColor: colors.purple,
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '$' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'K';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 11. Presentation Chart
function createPresentationChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Presentations',
                data: [45, 52, 48, 55, 62, 58, 65, 70, 68, 75, 78, 82],
                borderColor: colors.teal,
                backgroundColor: colors.teal + '20',
                tension: 0.3,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 12. Sales Activity Bar Chart
function createSalesActivityBarChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
            datasets: [{
                label: 'Activities',
                data: [85, 92, 78, 105, 98, 115, 120, 110],
                backgroundColor: colors.primary,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 13. Deal Amount by Source (Stacked Area)
function createDealSourceChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['19 Jul', '26 Jul', '2 Aug', '9 Aug', '16 Aug', '23 Aug', '30 Aug', '6 Sep', '13 Sep'],
            datasets: [
                {
                    label: 'Referrals',
                    data: [20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000, 95000],
                    backgroundColor: '#ff6b6b80',
                    borderColor: '#ff6b6b',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Email marketing',
                    data: [15000, 20000, 25000, 30000, 35000, 40000, 45000, 50000, 55000],
                    backgroundColor: '#4ecdc480',
                    borderColor: '#4ecdc4',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Paid search',
                    data: [10000, 15000, 20000, 25000, 30000, 35000, 40000, 42000, 45000],
                    backgroundColor: '#ff914d80',
                    borderColor: '#ff914d',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Organic search',
                    data: [5000, 8000, 12000, 15000, 18000, 22000, 25000, 28000, 30000],
                    backgroundColor: '#95e1d380',
                    borderColor: '#95e1d3',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Offline',
                    data: [3000, 5000, 7000, 10000, 12000, 15000, 18000, 20000, 22000],
                    backgroundColor: '#a8e6cf80',
                    borderColor: '#a8e6cf',
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        boxWidth: 12,
                        font: { size: 11 }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    stacked: true,
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'K';
                        }
                    }
                },
                x: {
                    stacked: true,
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 14. Closed vs Pipeline Value Chart (Sales x Marketing Dashboard)
function createClosedVsPipelineChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jul 2024', 'Aug 2024', 'Sept 2024', 'Oct 2024', 'Mar 2025', 'Dec 2024', 'Jan 2025', 'Feb 2025', 'Mar 2025', 'Apr 2025', 'May 2025', 'Jun 2025', 'Jul 2025'],
            datasets: [
                {
                    label: 'Closed amount',
                    data: [420000, 380000, 520000, 480000, 550000, 590000, 630000, 580000, 670000, 620000, 710000, 650000, 730000],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: false,
                    pointRadius: 4,
                    pointHoverRadius: 6
                },
                {
                    label: 'Pipeline amount',
                    data: [650000, 680000, 620000, 710000, 690000, 750000, 720000, 780000, 740000, 820000, 790000, 850000, 810000],
                    borderColor: '#e5e7eb',
                    backgroundColor: 'rgba(229, 231, 235, 0.3)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    align: 'end'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + (context.parsed.y / 1000).toFixed(0) + 'K';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'K';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 15. Deal Stage Horizontal Bar Chart
function createDealStageHorizontalChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Stage 5-7', 'Stage 2-4', 'Stage 3-4', 'Stage 1-3'],
            datasets: [{
                label: 'Deals',
                data: [495517, 614485, 332206, 304609],
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'],
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.parsed.x.toLocaleString() + ' deals';
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f3f5'
                    },
                    ticks: {
                        callback: function(value) {
                            return (value / 1000).toFixed(0) + 'K';
                        }
                    }
                },
                y: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 16. Pipeline by State Donut Chart
function createPipelineByStateChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['WON', 'SA', 'VIC', 'WA', 'QLD'],
            datasets: [{
                data: [33.3, 15.9, 14.3, 13.5, 23.0],
                backgroundColor: [
                    '#8b5cf6',
                    '#3b82f6',
                    '#10b981',
                    '#f59e0b',
                    '#06b6d4'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        boxWidth: 12,
                        padding: 15,
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    return {
                                        text: label + ' ' + value + '%',
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        hidden: false,
                                        index: i
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });
}

// 17. Pipeline by Industry Donut Chart
function createPipelineByIndustryChart(canvasId) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Tech', 'Insurance', 'Engineering', 'Professional services', 'Pharma/Healthcare'],
            datasets: [{
                data: [34.1, 23.8, 19.0, 14.3, 8.8],
                backgroundColor: [
                    '#8b5cf6',
                    '#3b82f6',
                    '#06b6d4',
                    '#14b8a6',
                    '#f59e0b'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        boxWidth: 12,
                        padding: 15,
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    return {
                                        text: label + ' ' + value + '%',
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        hidden: false,
                                        index: i
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });
}

// 18. GP% Gauge Chart (for Tech and Delivery Handover)
function createGPGaugeChart(canvasId, currentValue, targetValue) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    const percentage = (currentValue / targetValue) * 100;
    const remaining = 100 - percentage;
    
    // Determine color based on performance
    let gaugeColor;
    if (percentage >= 80) {
        gaugeColor = '#10b981'; // Green
    } else if (percentage >= 50) {
        gaugeColor = '#f59e0b'; // Orange
    } else if (percentage >= 20) {
        gaugeColor = '#ef4444'; // Red
    } else {
        gaugeColor = '#9ca3af'; // Gray
    }
    
    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [percentage, remaining],
                backgroundColor: [gaugeColor, '#f3f4f6'],
                borderWidth: 0,
                circumference: 180,
                rotation: 270
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: false
                }
            }
        }
    });
}

// Export functions for global use
window.createDealStageChart = createDealStageChart;
window.createTechnicalGPChart = createTechnicalGPChart;
window.createDeliveryGPChart = createDeliveryGPChart;
window.createConversionTrendChart = createConversionTrendChart;
window.createConversionFunnelChart = createConversionFunnelChart;
window.createPipelineValueChart = createPipelineValueChart;
window.createSalesActivityChart = createSalesActivityChart;
window.createDealSizeChart = createDealSizeChart;
window.createRevenueTrendChart = createRevenueTrendChart;
window.createWeightedPipeChart = createWeightedPipeChart;
window.createPresentationChart = createPresentationChart;
window.createSalesActivityBarChart = createSalesActivityBarChart;
window.createDealSourceChart = createDealSourceChart;
window.createClosedVsPipelineChart = createClosedVsPipelineChart;
window.createDealStageHorizontalChart = createDealStageHorizontalChart;
window.createPipelineByStateChart = createPipelineByStateChart;
window.createPipelineByIndustryChart = createPipelineByIndustryChart;
window.createGPGaugeChart = createGPGaugeChart;

