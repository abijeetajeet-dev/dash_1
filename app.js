// Microsoft KPI Dashboard Application

// Microsoft AI Strategy Dashboard Data - Consultant Grade (6-tab structure)
const dashboardData = {
  years: [2024, 2025, 2026, 2027],
  
  revenue_growth: {
    copilot_revenue: {
      values: [0, 1.2, 2.8, 4.5],
      unit: "% of total revenue",
      status: "On Track"
    },
    ai_sales_win_rate: {
      values: [45, 52, 58, 65],
      unit: "%",
      status: "On Track"
    },
    azure_ai_growth: {
      values: [175, 157, 125, 95],
      unit: "% YoY",
      status: "Normalizing"
    }
  },
  
  operational_efficiency: {
    labor_reduction: {
      values: [0, 15, 30, 45],
      unit: "%",
      status: "On Track"
    },
    operating_margin: {
      values: [4460, 4520, 4600, 4720],
      unit: "bps",
      status: "Expanding",
      display_format: "raw_bps"
    },
    cost_savings: {
      values: [500, 2800, 6200, 11500],
      unit: "$M",
      status: "Exceeding"
    }
  },
  
  customer_employee: {
    retention_rate: {
      values: [93.0, 93.5, 94.2, 95.0],
      unit: "%",
      status: "On Track",
      category: "customer"
    },
    nps_score: {
      values: [58, 62, 67, 72],
      unit: "NPS",
      status: "Strong Growth",
      category: "customer"
    },
    ai_adoption: {
      values: [45, 57, 70, 80],
      unit: "%",
      status: "On Track",
      category: "customer"
    },
    time_saved: {
      values: [0, 10, 15, 22],
      unit: "hrs/month",
      status: "Strong Impact",
      category: "employee"
    },
    onboarding_reduction: {
      values: [0, 25, 40, 55],
      unit: "%",
      status: "On Track",
      category: "employee"
    },
    code_completion: {
      values: [35, 48, 58, 68],
      unit: "%",
      status: "On Track",
      category: "employee"
    }
  },
  
  security_risk: {
    incident_reduction: {
      values: [0, 18, 32, 48],
      unit: "%",
      status: "Significant Progress"
    },
    threat_detection: {
      values: [0, 22, 40, 55],
      unit: "% reduction",
      status: "Accelerating"
    },
    ddos_mitigation: {
      values: [1.2, 1.8, 2.5, 3.2],
      unit: "millions",
      status: "On Track"
    }
  },
  
  esg_sustainability: {
    carbon_reduction: {
      values: [0, 6.3, 12, 20],
      unit: "%",
      status: "On Track"
    },
    water_efficiency: {
      values: [50, 65, 80, 90],
      unit: "%",
      status: "On Track"
    },
    renewable_energy: {
      values: [19.8, 24.5, 30.2, 36.0],
      unit: "GW",
      status: "On Track"
    },
    esg_score: {
      values: [72, 78, 84, 90],
      unit: "out of 100",
      status: "Improving"
    },
    scope3_reduction: {
      values: [0, 3, 8, 15],
      unit: "%",
      status: "On Track"
    }
  },
  
  azure_growth_waterfall: {
    start: 175,
    changes: [
      { year: 2025, value: -18, label: "Market Maturation" },
      { year: 2026, value: -32, label: "Base Effect" },
      { year: 2027, value: -30, label: "Competition" }
    ],
    end: 95
  },
  
  financial_trajectory: [
    {
      fiscal_year: "FY2024",
      total_revenue: 245.1,
      azure_revenue: 68.0,
      ai_services: 10.5,
      copilot: 0.8,
      operating_income: 105.4,
      net_income: 88.1,
      operating_margin: 43.0
    },
    {
      fiscal_year: "FY2025",
      total_revenue: 280.5,
      azure_revenue: 75.0,
      ai_services: 13.2,
      copilot: 2.4,
      operating_income: 120.6,
      net_income: 101.0,
      operating_margin: 43.0
    },
    {
      fiscal_year: "FY2026",
      total_revenue: 318.4,
      azure_revenue: 95.0,
      ai_services: 18.5,
      copilot: 5.6,
      operating_income: 143.3,
      net_income: 118.7,
      operating_margin: 45.0
    },
    {
      fiscal_year: "FY2027",
      total_revenue: 358.2,
      azure_revenue: 115.0,
      ai_services: 26.8,
      copilot: 9.2,
      operating_income: 164.9,
      net_income: 136.4,
      operating_margin: 46.0
    }
  ],
  
  operational_metrics: [
    {
      metric: "Copilot Active Users",
      unit: "M users",
      q4_fy2025: 12.5,
      q4_fy2026: 38.0,
      q4_fy2027: 55.0,
      priority: "Critical"
    },
    {
      metric: "Azure Uptime",
      unit: "%",
      q4_fy2025: 99.92,
      q4_fy2026: 99.96,
      q4_fy2027: 99.97,
      priority: "Critical"
    },
    {
      metric: "Security Incidents",
      unit: "Count/Month",
      q4_fy2025: 100,
      q4_fy2026: 50,
      q4_fy2027: 30,
      priority: "Critical"
    },
    {
      metric: "Customer NPS",
      unit: "Score",
      q4_fy2025: 42,
      q4_fy2026: 52,
      q4_fy2027: 55,
      priority: "High"
    },
    {
      metric: "Employee Productivity Gain",
      unit: "%",
      q4_fy2025: 10,
      q4_fy2026: 15,
      q4_fy2027: 18,
      priority: "High"
    }
  ]
};

// Chart instances
let revenueTrajectoryChart = null;
let waterfallChart = null;
let operationalChart = null;
let retentionChart = null;
let correlationChart = null;
let securityChart = null;
let emissionsChart = null;

// Dashboard state
let currentTab = 'executive';
let selectedYear = 'all';
let presentationMode = false;
let currentTabIndex = 0;
const tabOrder = ['executive', 'revenue', 'operational', 'customer', 'security', 'esg'];

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
  initializeTabs();
  initializeYearFilters();
  initializeCharts();
  initializeInteractivity();
  initializePresentationMode();
  
  // Add smooth transitions
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.3s ease';
    document.body.style.opacity = '1';
  }, 100);
  
  console.log('Microsoft AI Strategy Dashboard initialized - 6 tabs active (Executive Summary focus)');
});

// Tab Navigation
function initializeTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabButtons.forEach((button, index) => {
    button.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      switchToTab(targetTab, index);
    });
  });
}

function switchToTab(targetTab, tabIndex) {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  // Remove active class from all buttons and contents
  tabButtons.forEach(btn => btn.classList.remove('active'));
  tabContents.forEach(content => content.classList.remove('active'));
  
  // Add active class to target button and content
  const targetButton = document.querySelector(`[data-tab="${targetTab}"]`);
  const targetContent = document.getElementById(targetTab);
  
  if (targetButton && targetContent) {
    targetButton.classList.add('active');
    targetContent.classList.add('active');
    currentTab = targetTab;
    currentTabIndex = tabIndex !== undefined ? tabIndex : tabOrder.indexOf(targetTab);
    
    // Update tab dots in footer
    updateTabDots();
    
    // Reinitialize charts for the active tab
    setTimeout(() => {
      initializeChartsForTab(targetTab);
    }, 100);
  }
}

function updateTabDots() {
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentTabIndex);
  });
}

// Initialize Charts
function initializeCharts() {
  initializeChartsForTab(currentTab);
}

function initializeChartsForTab(tab) {
  switch (tab) {
    case 'executive':
      // Executive summary doesn't need charts initially
      break;
    case 'revenue':
      initializeRevenueTrajectoryChart();
      initializeWaterfallChart();
      break;
    case 'operational':
      initializeOperationalChart();
      break;
    case 'customer':
      initializeRetentionChart();
      initializeCorrelationChart();
      break;
    case 'security':
      initializeSecurityChart();
      break;
    case 'esg':
      initializeEmissionsChart();
      break;
  }
}

// Year Filter Initialization
function initializeYearFilters() {
  const yearButtons = document.querySelectorAll('.year-btn');
  
  yearButtons.forEach(button => {
    button.addEventListener('click', function() {
      const year = this.getAttribute('data-year');
      
      // Remove active class from all year buttons
      yearButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      selectedYear = year;
      updateDashboardForYear(year);
    });
  });
}

function initializeRevenueTrajectoryChart() {
  const ctx = document.getElementById('revenueTrajectoryChart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (revenueTrajectoryChart) {
    revenueTrajectoryChart.destroy();
  }
  
  const data = {
    labels: dashboardData.years,
    datasets: [
      {
        label: 'Copilot Revenue Uplift (%)',
        data: dashboardData.revenue_growth.copilot_revenue.values,
        borderColor: '#0078D4',
        backgroundColor: 'rgba(0, 120, 212, 0.1)',
        fill: false,
        tension: 0.3,
        yAxisID: 'y'
      },
      {
        label: 'AI Sales Win Rate (%)',
        data: dashboardData.revenue_growth.ai_sales_win_rate.values,
        borderColor: '#107C10',
        backgroundColor: 'rgba(16, 124, 16, 0.1)',
        fill: false,
        tension: 0.3,
        borderDash: [5, 5],
        yAxisID: 'y'
      },
      {
        label: 'Azure AI Growth Rate (%)',
        data: dashboardData.revenue_growth.azure_ai_growth.values,
        borderColor: '#FF8C00',
        backgroundColor: 'rgba(255, 140, 0, 0.1)',
        fill: false,
        tension: 0.3,
        borderDash: [2, 2],
        yAxisID: 'y1'
      }
    ]
  };
  
  const config = {
    type: 'line',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            font: { size: 12 }
          }
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: 'rgba(50, 49, 48, 0.9)',
          titleColor: '#FFFFFF',
          bodyColor: '#FFFFFF',
          borderColor: '#0078D4',
          borderWidth: 1
        }
      },
      scales: {
        x: {
          display: true,
          title: {
            display: true,
            text: 'Year'
          }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: {
            display: true,
            text: 'Revenue % & Win Rate %'
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: {
            display: true,
            text: 'Growth Rate %'
          },
          grid: {
            drawOnChartArea: false
          }
        }
      }
    }
  };
  
  revenueTrajectoryChart = new Chart(ctx, config);
}

function initializeWaterfallChart() {
  const ctx = document.getElementById('waterfallChart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (waterfallChart) {
    waterfallChart.destroy();
  }
  
  const waterfall = dashboardData.azure_growth_waterfall;
  
  const data = {
    labels: ['2024 Start', '2025 Change', '2026 Change', '2027 Change', '2027 End'],
    datasets: [{
      label: 'Azure AI Growth Rate',
      data: [
        waterfall.start,
        waterfall.start + waterfall.changes[0].value,
        waterfall.start + waterfall.changes[0].value + waterfall.changes[1].value,
        waterfall.start + waterfall.changes[0].value + waterfall.changes[1].value + waterfall.changes[2].value,
        waterfall.end
      ],
      backgroundColor: [
        '#107C10',
        '#D13438',
        '#D13438',
        '#D13438',
        '#107C10'
      ],
      borderColor: '#323130',
      borderWidth: 1
    }]
  };
  
  const config = {
    type: 'bar',
    data: data,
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
              return `${context.parsed.y}% Growth Rate`;
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Timeline'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Growth Rate (%)'
          },
          min: 0,
          max: 200
        }
      }
    }
  };
  
  waterfallChart = new Chart(ctx, config);
}

// Additional Chart Initialization Functions
function initializeOperationalChart() {
  const ctx = document.getElementById('operationalChart');
  if (!ctx) return;
  
  if (operationalChart) {
    operationalChart.destroy();
  }
  
  const data = {
    labels: dashboardData.years,
    datasets: [
      {
        label: 'Cost Savings ($M)',
        data: dashboardData.operational_efficiency.cost_savings.values,
        backgroundColor: '#0078D4',
        yAxisID: 'y'
      },
      {
        label: 'Labor Reduction (%)',
        data: dashboardData.operational_efficiency.labor_reduction.values,
        backgroundColor: '#107C10',
        yAxisID: 'y1'
      },
      {
        label: 'Operating Margin (bps)',
        data: dashboardData.operational_efficiency.operating_margin.values,
        backgroundColor: '#FF8C00',
        yAxisID: 'y2'
      }
    ]
  };
  
  operationalChart = new Chart(ctx, {
    type: 'bar',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            font: { size: 12 }
          }
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          callbacks: {
            label: function(context) {
              if (context.datasetIndex === 2) {
                return 'Operating Margin: ' + context.parsed.y + ' bps';
              }
              return context.dataset.label + ': ' + context.parsed.y + (context.datasetIndex === 0 ? 'M' : '%');
            }
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: { display: true, text: 'Cost Savings ($M)' }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: { display: true, text: 'Percentage (%)' },
          grid: { drawOnChartArea: false }
        },
        y2: {
          type: 'linear',
          display: true,
          position: 'right',
          title: { display: true, text: 'Operating Margin (bps)' },
          grid: { drawOnChartArea: false },
          min: 4400,
          max: 4800
        }
      }
    }
  });
}

function initializeRetentionChart() {
  const ctx = document.getElementById('retentionChart');
  if (!ctx) return;
  
  if (retentionChart) {
    retentionChart.destroy();
  }
  
  retentionChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dashboardData.years,
      datasets: [{
        label: 'Customer Retention Rate (%)',
        data: dashboardData.customer_employee.retention_rate.values,
        borderColor: '#0078D4',
        backgroundColor: 'rgba(0, 120, 212, 0.1)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          min: 84,
          max: 87,
          title: { display: true, text: 'Retention Rate (%)' }
        }
      }
    }
  });
}

function initializeCorrelationChart() {
  const ctx = document.getElementById('correlationChart');
  if (!ctx) return;
  
  if (correlationChart) {
    correlationChart.destroy();
  }
  
  correlationChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dashboardData.years,
      datasets: [
        {
          label: 'Customer NPS Score',
          data: dashboardData.customer_employee.nps_score.values,
          borderColor: '#0066CC',
          backgroundColor: 'rgba(0, 102, 204, 0.1)',
          fill: false,
          tension: 0.3,
          yAxisID: 'y'
        },
        {
          label: 'Employee Time Saved (hrs/month)',
          data: dashboardData.customer_employee.time_saved.values,
          borderColor: '#00A86B',
          backgroundColor: 'rgba(0, 168, 107, 0.1)',
          fill: false,
          tension: 0.3,
          yAxisID: 'y1'
        },
        {
          label: 'AI Adoption Rate (%)',
          data: dashboardData.customer_employee.ai_adoption.values,
          borderColor: '#FF9500',
          backgroundColor: 'rgba(255, 149, 0, 0.1)',
          fill: false,
          tension: 0.3,
          yAxisID: 'y2'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            font: { size: 12 }
          }
        }
      },
      scales: {
        x: {
          display: true,
          title: {
            display: true,
            text: 'Year'
          }
        },
        y: { 
          title: { display: true, text: 'NPS Score' },
          min: 50,
          max: 75
        },
        y1: { 
          type: 'linear', 
          display: true, 
          position: 'right',
          title: { display: true, text: 'Hours Saved' },
          grid: { drawOnChartArea: false },
          min: 0,
          max: 25
        },
        y2: {
          type: 'linear',
          display: false,
          position: 'right'
        }
      }
    }
  });
}

function initializeSecurityChart() {
  const ctx = document.getElementById('securityChart');
  if (!ctx) return;
  
  if (securityChart) {
    securityChart.destroy();
  }
  
  securityChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dashboardData.years,
      datasets: [
        {
          label: 'Security Incident Reduction (%)',
          data: dashboardData.security_risk.incident_reduction.values,
          borderColor: '#0066CC',
          backgroundColor: 'rgba(0, 102, 204, 0.1)',
          fill: false,
          tension: 0.3
        },
        {
          label: 'Mean Time to Detect Reduction (%)',
          data: dashboardData.security_risk.threat_detection.values,
          borderColor: '#00A86B',
          backgroundColor: 'rgba(0, 168, 107, 0.1)',
          fill: false,
          tension: 0.3
        },
        {
          label: 'DDoS Attacks Mitigated (M)',
          data: dashboardData.security_risk.ddos_mitigation.values,
          borderColor: '#FF9500',
          backgroundColor: 'rgba(255, 149, 0, 0.1)',
          fill: false,
          tension: 0.3,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            font: { size: 12 }
          }
        },
        tooltip: {
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        x: {
          display: true,
          title: {
            display: true,
            text: 'Year'
          }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: {
            display: true,
            text: 'Percentage Reduction (%)'
          },
          min: 0,
          max: 60
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: {
            display: true,
            text: 'Attacks Mitigated (Millions)'
          },
          grid: {
            drawOnChartArea: false
          },
          min: 0,
          max: 4
        }
      }
    }
  });
}

function initializeEmissionsChart() {
  const ctx = document.getElementById('emissionsChart');
  if (!ctx) return;
  
  if (emissionsChart) {
    emissionsChart.destroy();
  }
  
  emissionsChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dashboardData.years,
      datasets: [
        {
          label: 'Carbon Intensity Reduction (%)',
          data: dashboardData.esg_sustainability.carbon_reduction.values,
          borderColor: '#00A86B',
          backgroundColor: 'rgba(0, 168, 107, 0.1)',
          fill: false,
          tension: 0.3
        },
        {
          label: 'Renewable Energy (GW)',
          data: dashboardData.esg_sustainability.renewable_energy.values,
          borderColor: '#0066CC',
          backgroundColor: 'rgba(0, 102, 204, 0.1)',
          fill: false,
          tension: 0.3,
          yAxisID: 'y1'
        },
        {
          label: 'ESG Score',
          data: dashboardData.esg_sustainability.esg_score.values,
          borderColor: '#FF9500',
          backgroundColor: 'rgba(255, 149, 0, 0.1)',
          fill: false,
          tension: 0.3,
          yAxisID: 'y2'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            font: { size: 12 }
          }
        }
      },
      scales: {
        x: {
          display: true,
          title: {
            display: true,
            text: 'Year'
          }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: {
            display: true,
            text: 'Carbon Reduction (%)'
          }
        },
        y1: {
          type: 'linear',
          display: false,
          position: 'right'
        },
        y2: {
          type: 'linear',
          display: false,
          position: 'right'
        }
      }
    }
  });
}

// Initialize Interactivity
function initializeInteractivity() {
  // Hero card click handlers
  const heroCards = document.querySelectorAll('.hero-card');
  heroCards.forEach(card => {
    card.addEventListener('click', function() {
      this.style.transform = 'translateY(-4px) scale(1.02)';
      setTimeout(() => {
        this.style.transform = '';
      }, 200);
    });
  });
  
  // Add keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (presentationMode) {
      if (e.key === 'ArrowLeft') {
        navigateTab(-1);
      } else if (e.key === 'ArrowRight') {
        navigateTab(1);
      } else if (e.key === 'Escape') {
        exitPresentationMode();
      }
    }
  });
}

function highlightRelatedMetrics(metric) {
  // Remove existing highlights
  document.querySelectorAll('.highlight').forEach(el => {
    el.classList.remove('highlight');
  });
  
  // Add highlight class to related elements
  const relatedElements = document.querySelectorAll(`[data-metric="${metric}"]`);
  relatedElements.forEach(el => {
    el.classList.add('highlight');
  });
  
  // Show notification
  showNotification(`Highlighted metrics related to ${metric.replace('-', ' ').toUpperCase()}`);
}

function addHoverTooltips() {
  const metricCards = document.querySelectorAll('.metric-card, .summary-card');
  
  metricCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const tooltip = createTooltip(this);
      if (tooltip) {
        document.body.appendChild(tooltip);
        positionTooltip(tooltip, this);
      }
    });
    
    card.addEventListener('mouseleave', function() {
      const tooltip = document.querySelector('.chart-tooltip');
      if (tooltip) {
        tooltip.remove();
      }
    });
  });
}

function createTooltip(element) {
  const metric = element.getAttribute('data-metric');
  if (!metric) return null;
  
  const tooltip = document.createElement('div');
  tooltip.className = 'chart-tooltip show';
  
  // Get tooltip content based on metric
  const tooltipContent = getTooltipContent(metric);
  tooltip.innerHTML = tooltipContent;
  
  return tooltip;
}

function getTooltipContent(metric) {
  const tooltipData = {
    'azure-revenue': 'Azure cloud services revenue including compute, storage, and networking services',
    'ai-services': 'Revenue from AI and cognitive services including OpenAI partnership',
    'copilot': 'Revenue from Microsoft Copilot across all products and services',
    'market-share': 'Microsoft\'s share of the global cloud infrastructure market'
  };
  
  return tooltipData[metric] || 'Detailed metric information';
}

function positionTooltip(tooltip, element) {
  const rect = element.getBoundingClientRect();
  tooltip.style.left = `${rect.left + rect.width / 2}px`;
  tooltip.style.top = `${rect.top - 40}px`;
  tooltip.style.transform = 'translateX(-50%)';
}

function updateDashboardForYear(year) {
  console.log(`Updating dashboard data for ${year}`);
  
  // Update hero cards based on selected year
  const heroCards = document.querySelectorAll('.hero-card');
  heroCards.forEach(card => {
    updateCardForYear(card, year);
  });
  
  // Refresh charts
  initializeChartsForTab(currentTab);
  
  showNotification(`Dashboard updated for ${year === 'all' ? 'All Years' : year}`);
}

function updateCardForYear(card, year) {
  const metric = card.getAttribute('data-metric');
  const kpiData = dashboardData.strategic_kpis.find(kpi => 
    kpi.category.toLowerCase().replace(/\s+/g, '-').includes(metric.split('-')[0])
  );
  
  if (!kpiData) return;
  
  const currentValue = card.querySelector('.current-value');
  const targetSpan = card.querySelector('.target');
  
  if (currentValue && targetSpan && kpiData[`${year}_projection`]) {
    const newValue = kpiData[`${year}_projection`];
    const unit = kpiData.unit;
    
    currentValue.textContent = `${newValue}${unit}`;
    
    // Add animation effect
    currentValue.style.transform = 'scale(1.1)';
    setTimeout(() => {
      currentValue.style.transform = 'scale(1)';
    }, 200);
  }
}

// Presentation Mode Functions
function initializePresentationMode() {
  // Create presentation mode overlay (hidden by default)
  const presentationOverlay = document.createElement('div');
  presentationOverlay.className = 'presentation-mode';
  presentationOverlay.innerHTML = `
    <div class="presentation-content">
      <button class="exit-btn" onclick="exitPresentationMode()">✕</button>
      <div class="presentation-nav">
        <button class="nav-arrow" onclick="navigateTab(-1)">◄ Previous</button>
        <span class="tab-counter">1 of 4</span>
        <button class="nav-arrow" onclick="navigateTab(1)">Next ►</button>
      </div>
    </div>
  `;
  document.body.appendChild(presentationOverlay);
}

function togglePresentationMode() {
  if (presentationMode) {
    exitPresentationMode();
  } else {
    enterPresentationMode();
  }
}

function enterPresentationMode() {
  presentationMode = true;
  const overlay = document.querySelector('.presentation-mode');
  const mainContent = document.querySelector('.main-content');
  const presentationContent = overlay.querySelector('.presentation-content');
  
  // Clone current tab content into presentation mode
  const activeTab = document.querySelector('.tab-content.active');
  if (activeTab) {
    const clonedContent = activeTab.cloneNode(true);
    presentationContent.insertBefore(clonedContent, presentationContent.querySelector('.presentation-nav'));
  }
  
  overlay.classList.add('active');
  updatePresentationCounter();
  
  // Hide main content
  document.querySelector('header').style.display = 'none';
  document.querySelector('.nav-tabs').style.display = 'none';
  document.querySelector('footer').style.display = 'none';
}

function exitPresentationMode() {
  presentationMode = false;
  const overlay = document.querySelector('.presentation-mode');
  overlay.classList.remove('active');
  
  // Show main content
  document.querySelector('header').style.display = 'block';
  document.querySelector('.nav-tabs').style.display = 'block';
  document.querySelector('footer').style.display = 'block';
  
  // Clear presentation content
  const presentationContent = overlay.querySelector('.presentation-content');
  const tabContent = presentationContent.querySelector('.tab-content');
  if (tabContent) {
    tabContent.remove();
  }
}

function navigateTab(direction) {
  const newIndex = currentTabIndex + direction;
  
  if (newIndex >= 0 && newIndex < tabOrder.length) {
    switchToTab(tabOrder[newIndex], newIndex);
    
    if (presentationMode) {
      // Update presentation content
      const overlay = document.querySelector('.presentation-mode');
      const presentationContent = overlay.querySelector('.presentation-content');
      const existingContent = presentationContent.querySelector('.tab-content');
      if (existingContent) {
        existingContent.remove();
      }
      
      const activeTab = document.querySelector('.tab-content.active');
      if (activeTab) {
        const clonedContent = activeTab.cloneNode(true);
        presentationContent.insertBefore(clonedContent, presentationContent.querySelector('.presentation-nav'));
      }
      
      updatePresentationCounter();
    }
  }
}

function updatePresentationCounter() {
  const counter = document.querySelector('.tab-counter');
  if (counter) {
    counter.textContent = `${currentTabIndex + 1} of 6`;
  }
}

// Utility Functions
function refreshData() {
  showNotification('Refreshing dashboard data...');
  
  // Simulate data refresh
  setTimeout(() => {
    // Update timestamp
    const timestamp = document.querySelector('.timestamp');
    if (timestamp) {
      timestamp.textContent = `Last updated: ${new Date().toLocaleString()}`;
    }
    
    // Reinitialize charts
    initializeCharts();
    
    showNotification('Dashboard data refreshed successfully!', 'success');
  }, 1000);
}

function exportData() {
  showNotification('Preparing export...');
  
  // Simulate export functionality
  setTimeout(() => {
    // Create a simple CSV-like data structure
    const exportData = {
      timestamp: new Date().toISOString(),
      kpis: dashboardData.strategic_kpis,
      financial: dashboardData.financial_trajectory,
      operational: dashboardData.operational_metrics
    };
    
    // In a real application, this would trigger an actual download
    console.log('Export data:', exportData);
    
    showNotification('Data exported successfully! Check console for details.', 'success');
  }, 1500);
}

function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-message">${message}</span>
      <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
    </div>
  `;
  
  // Add notification styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#107C10' : type === 'error' ? '#D13438' : '#0078D4'};
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    animation: slideIn 0.3s ease;
    max-width: 400px;
  `;
  
  // Add slide-in animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    .notification-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .notification-close {
      background: none;
      border: none;
      color: white;
      font-size: 18px;
      cursor: pointer;
      padding: 0;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(notification);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 5000);
}

// Add CSS for highlight effect
const highlightStyle = document.createElement('style');
highlightStyle.textContent = `
  .highlight {
    transform: scale(1.02);
    box-shadow: 0 8px 20px rgba(0, 120, 212, 0.3) !important;
    border: 2px solid #0078D4 !important;
    transition: all 0.3s ease;
  }
`;
document.head.appendChild(highlightStyle);

// Add professional Chart.js styling defaults
Chart.defaults.font.family = "'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
Chart.defaults.color = '#4a4a4a';
Chart.defaults.borderColor = '#E0E0E0';
Chart.defaults.plugins.legend.labels.padding = 20;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(26, 26, 26, 0.9)';
Chart.defaults.plugins.tooltip.titleColor = '#FFFFFF';
Chart.defaults.plugins.tooltip.bodyColor = '#FFFFFF';
Chart.defaults.plugins.tooltip.borderColor = '#0066CC';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.cornerRadius = 8;

// Professional grid and axis styling
Chart.defaults.scale.grid.color = '#F0F0F0';
Chart.defaults.scale.ticks.color = '#666666';
Chart.defaults.scale.title.color = '#4a4a4a';
Chart.defaults.scale.title.font.weight = '600';

// Export functions for global access
window.refreshData = refreshData;
window.exportData = exportData;
window.togglePresentationMode = togglePresentationMode;
window.exitPresentationMode = exitPresentationMode;
window.navigateTab = navigateTab;