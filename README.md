# Smart Cargo Loading Optimization using Fractional Knapsack Algorithm

## Overview

This is a professional web-based application that implements the **Fractional Knapsack Algorithm** to optimize cargo loading. The application helps users maximize profit while respecting truck capacity constraints by intelligently selecting and allocating cargo items.

### Key Features

✨ **Modern UI** - Clean, responsive design with gradient backgrounds and smooth animations
📊 **Live Visualizations** - Real-time charts using Chart.js for profit distribution and capacity usage
⚙️ **Advanced Algorithm** - Implements Fractional Knapsack with O(n log n) time complexity
📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
🎯 **Beginner-Friendly** - Easy to use interface with sample data and helpful documentation
💾 **Data Export** - Export optimization results to CSV format

---

## Project Structure

```
cargo-project/
│
├── app.py                      # Main Flask application
├── requirements.txt            # Python dependencies
├── README.md                   # This file
│
├── algorithm/
│   ├── __init__.py            # Package initialization
│   └── knapsack.py            # Fractional Knapsack Algorithm implementation
│
├── templates/
│   ├── index.html             # Main dashboard page
│   ├── layout.html            # Base template with navigation
│   └── result.html            # Results page template
│
├── static/
│   ├── css/
│   │   └── style.css          # Custom CSS styling
│   │
│   ├── js/
│   │   └── script.js          # Frontend JavaScript functionality
│   │
│   └── images/                # Image assets directory
│
├── database/
│   └── cargo.db               # SQLite database (optional)
│
└── screenshots/               # Project screenshots directory
```

---

## Installation & Setup

### Prerequisites

- **Python** 3.7 or higher
- **pip** (Python package manager)
- **git** (optional, for version control)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Step 1: Clone/Download the Project

```bash
# Navigate to the projects directory
cd c:\projects

# If using git (optional)
git clone <repository-url>
cd cargo
```

### Step 2: Create Virtual Environment (Recommended)

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
# Install required packages
pip install -r requirements.txt
```

This will install:
- Flask 2.3.3 - Web framework
- Werkzeug 2.3.7 - WSGI utilities
- Additional dependencies

### Step 4: Run the Application

```bash
# Run Flask development server
python app.py
```

Expected output:
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

### Step 5: Access the Application

Open your web browser and navigate to:
```
http://localhost:5000
```

---

## How to Use

### Adding Cargo Items

1. **Enter Truck Capacity**: Specify the maximum weight your truck can carry
2. **Add Items**: For each item, enter:
   - **Item Name**: Descriptive name (e.g., "Electronics Box")
   - **Weight**: Item weight in units
   - **Value**: Item value/profit in dollars ($)
3. **Click Add Item**: Item is added to the list

### Sample Data

- Click **"Load Sample Data"** to quickly populate the form with example items
- Useful for testing and understanding the application

### Running Optimization

1. Ensure you've added at least one item
2. Click **"Optimize Cargo"** button
3. Wait for the algorithm to process
4. Results will display with visualizations

### Understanding Results

- **Total Profit**: Maximum achievable profit with selected items
- **Capacity Used**: Total weight of cargo loaded
- **Remaining Space**: Unused truck capacity
- **Efficiency**: Average profit per unit weight
- **Selected Items Table**: Shows items taken, fraction taken, weight, and profit

### Visualizations

**Profit Distribution Pie Chart**
- Shows proportion of profit from each cargo item
- Helps identify high-value items

**Capacity Usage Bar Chart**
- Displays used vs. available capacity
- Visual representation of space utilization

---

## Algorithm Explanation

### Fractional Knapsack Problem

The Fractional Knapsack algorithm solves the optimization problem:
- **Goal**: Maximize total profit
- **Constraint**: Total weight ≤ Truck Capacity
- **Flexibility**: Items can be taken as fractions

### Algorithm Steps

1. **Calculate Ratio**: For each item, calculate value-to-weight ratio
   ```
   ratio = value / weight
   ```

2. **Sort Items**: Sort items by ratio in descending order
   - Items with highest profit-per-unit-weight come first

3. **Greedy Selection**: Take items in order:
   - If item fits completely, take the whole item
   - If item doesn't fit, take the fraction that fits
   - Stop when truck is full

4. **Return Result**: Collected items maximize profit

### Example

```
Items:
- Gold Bar: Weight=10, Value=500, Ratio=50
- Silver: Weight=8, Value=300, Ratio=37.5
- Diamond: Weight=5, Value=450, Ratio=90
Capacity: 20

Sorted by ratio: Diamond(90) > Gold(50) > Silver(37.5)

Selection:
- Diamond (5 units, $450) - Take fully, remaining: 15 units
- Gold (10 units, $500) - Take fully, remaining: 5 units
- Silver (8 units, $300) - Take 5/8 (62.5%), $187.50

Total: 20 units, $1137.50
```

### Complexity Analysis

- **Time Complexity**: O(n log n) - Dominated by sorting
- **Space Complexity**: O(n) - For storing items and results

---

## Technology Stack

### Backend
- **Flask** 2.3.3 - Lightweight Python web framework
- **Python** 3.7+ - Programming language
- **Werkzeug** - WSGI utilities for HTTP handling

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **JavaScript (ES6+)** - Client-side interactivity
- **Bootstrap 5.3** - Responsive UI framework
- **Chart.js 3.9** - Data visualization library
- **Font Awesome 6.4** - Icon library

### Design
- **Responsive Design** - Mobile-first approach
- **Accessibility** - WCAG compliant
- **Performance** - Optimized for fast loading

---

## Features Explained

### 1. Dashboard Interface
- Clean, modern design with gradient backgrounds
- Responsive layout adapts to screen size
- Intuitive navigation and controls

### 2. Form Validation
- Real-time input validation
- Clear error messages
- Helpful tooltips and placeholders

### 3. Results Display
- Summary statistics in card layout
- Color-coded status indicators
- Detailed results table

### 4. Visualizations
- Interactive pie charts for profit distribution
- Bar charts for capacity usage
- Charts update in real-time

### 5. Data Management
- Add/remove items easily
- Load sample data for quick testing
- Clear all data with confirmation

### 6. Responsive Design
- Works on desktop, tablet, mobile
- Touch-friendly buttons and inputs
- Adaptive layout

### 7. Accessibility
- Semantic HTML structure
- ARIA labels for screen readers
- Keyboard navigation support
- High contrast color scheme

---

## Sample Data

The application includes sample cargo data:

```python
{
    'items': [
        {'name': 'Electronics Box', 'weight': 8, 'value': 450},
        {'name': 'Clothing Bundle', 'weight': 12, 'value': 200},
        {'name': 'Furniture Set', 'weight': 20, 'value': 300},
        {'name': 'Luxury Items', 'weight': 5, 'value': 400},
        {'name': 'Grocery Supplies', 'weight': 15, 'value': 180},
    ],
    'capacity': 40
}
```

---

## API Endpoints

### 1. GET /
**Description**: Main dashboard page
**Response**: HTML page

### 2. POST /optimize
**Description**: Run cargo optimization algorithm
**Request Body**:
```json
{
    "items": [
        {
            "name": "Item Name",
            "weight": 10.5,
            "value": 500.0
        }
    ],
    "capacity": 100.0
}
```

**Response**:
```json
{
    "success": true,
    "result": {
        "selected_items": [...],
        "total_profit": 1500.50,
        "total_weight": 95.0,
        "remaining_capacity": 5.0,
        "efficiency": 15.79
    },
    "chart_data": {...}
}
```

### 3. GET /sample-data
**Description**: Get sample cargo data
**Response**:
```json
{
    "items": [...],
    "capacity": 40
}
```

---

## File Descriptions

### Backend Files

**app.py** (Main Application)
- Flask application initialization
- Route definitions
- Request validation
- Response formatting
- Error handling
- Comments: Explains each section thoroughly

**algorithm/knapsack.py** (Algorithm Implementation)
- FractionalKnapsack class
- solve() method for optimization
- Helper methods for calculations
- Detailed algorithm documentation
- Time/space complexity analysis

**algorithm/__init__.py**
- Package initialization
- Exports public classes and functions

### Frontend Files

**templates/layout.html** (Base Template)
- Navigation bar structure
- Footer section
- Bootstrap integration
- External dependencies
- Modal for about section

**templates/index.html** (Main Dashboard)
- Form for adding cargo items
- Results display section
- Statistics cards
- Chart containers
- Results table

**static/css/style.css** (Styling)
- CSS variables for colors
- Global styles
- Component-specific styling
- Animations and transitions
- Responsive media queries
- Hover effects

**static/js/script.js** (Frontend Logic)
- DOM manipulation
- Form validation
- API communication
- Chart management
- User feedback
- Event handling

---

## Configuration & Customization

### Modify Application Settings

Edit `app.py`:
```python
if __name__ == '__main__':
    app.run(
        host='127.0.0.1',  # Change to '0.0.0.0' for external access
        port=5000,          # Change port number if needed
        debug=True,         # Set to False in production
        use_reloader=True
    )
```

### Customize Theme Colors

Edit `static/css/style.css`:
```css
:root {
    --primary-color: #4ECDC4;      /* Main theme color */
    --primary-dark: #2E8B9E;       /* Dark variant */
    --success-color: #26D07C;      /* Success color */
    --danger-color: #FF6B6B;       /* Error color */
}
```

### Change Sample Data

Edit `app.py` in `get_sample_data()` function:
```python
@app.route('/sample-data', methods=['GET'])
def get_sample_data():
    sample_data = {
        'items': [
            {'name': 'Your Item', 'weight': 10, 'value': 500},
            # Add more items
        ],
        'capacity': 50
    }
    return jsonify(sample_data), 200
```

---

## Troubleshooting

### Issue: Port 5000 Already in Use
**Solution**: Change port in `app.py`
```python
app.run(port=5001)  # Use different port
```

### Issue: Module Not Found Error
**Solution**: Ensure virtual environment is activated and requirements installed
```bash
pip install -r requirements.txt
```

### Issue: Charts Not Displaying
**Solution**: Check browser console for errors
- Ensure Chart.js is loaded (check network tab)
- Verify Chart.js version compatibility

### Issue: Slow Performance
**Solution**: 
- Reduce number of items
- Check browser memory usage
- Clear browser cache

### Issue: Can't Connect to localhost
**Solution**: 
- Ensure Flask is running
- Check firewall settings
- Use `http://127.0.0.1:5000` instead of `localhost`

---

## Production Deployment

### Using Gunicorn (Recommended)

1. Install Gunicorn:
```bash
pip install gunicorn
```

2. Run with Gunicorn:
```bash
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

### Environment Variables

Create `.env` file:
```
FLASK_ENV=production
DEBUG=False
FLASK_APP=app.py
```

### Security Considerations

- Set `DEBUG=False` in production
- Use strong SECRET_KEY
- Enable HTTPS
- Validate all inputs
- Use environment variables for sensitive data

---

## Browser Compatibility

✅ **Supported Browsers**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

❌ **Not Supported**:
- Internet Explorer
- Old mobile browsers

---

## Performance Optimization

- Minified CSS/JavaScript in production
- Chart.js library cached
- Efficient DOM updates
- Image optimization
- Lazy loading for charts

---

## Code Quality

### Comments
- Every function has a docstring
- Complex logic is explained
- Parameters documented
- Return values documented

### Best Practices
- Following PEP 8 for Python
- Consistent naming conventions
- Error handling throughout
- Input validation
- Clean code structure

---

## Future Enhancements

Potential features for future versions:
- [ ] Database integration for saving results
- [ ] User authentication and profiles
- [ ] Export to PDF
- [ ] Multiple optimization algorithms
- [ ] Advanced filtering options
- [ ] Real-time collaboration
- [ ] API documentation (Swagger)
- [ ] Mobile app version

---

## License

This project is provided as-is for educational and commercial purposes.

---

## Support & Contact

For issues, questions, or suggestions:
- Check the documentation above
- Review code comments
- Check browser console for errors
- Refer to API endpoints section

---

## Changelog

### Version 1.0 (Initial Release)
- ✅ Fractional Knapsack Algorithm implementation
- ✅ Modern responsive UI
- ✅ Real-time visualizations
- ✅ Complete documentation
- ✅ Sample data included
- ✅ Mobile-friendly design

---

## Credits

- **Algorithm**: Fractional Knapsack (Greedy Method)
- **Framework**: Flask
- **UI Framework**: Bootstrap 5
- **Charts**: Chart.js
- **Icons**: Font Awesome

---

## Conclusion

This application provides a professional, user-friendly solution for cargo loading optimization. Whether you're learning algorithms or solving real-world logistics problems, this tool makes optimization simple and visual.

**Happy Optimizing! 📦🚚**
