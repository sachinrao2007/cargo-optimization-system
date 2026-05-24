"""
Smart Cargo Loading Optimization Application

This is the main Flask application for the Fractional Knapsack Algorithm
visualization and optimization tool.

The application provides a web interface for users to:
1. Add cargo items with weight and value
2. Set truck capacity
3. Run the optimization algorithm
4. View results with visualizations

Author: Your Name
Date: 2024
"""

from flask import Flask, render_template, request, jsonify
from algorithm.knapsack import FractionalKnapsack
import json

# Initialize Flask application
app = Flask(__name__)
app.config['JSON_SORT_KEYS'] = False

# Create global instance of the knapsack solver
knapsack_solver = FractionalKnapsack()


@app.route('/')
def index():
    """
    Route: GET /
    
    Displays the main dashboard page where users can:
    - Add cargo items
    - Set truck capacity
    - Trigger optimization
    
    Returns:
        Rendered index.html template
    """
    return render_template('index.html')


@app.route('/optimize', methods=['POST'])
def optimize():
    """
    Route: POST /optimize
    
    Handles optimization request from the frontend.
    Receives cargo items and truck capacity, runs the algorithm,
    and returns optimized results with visualizations data.
    
    Expected JSON Request Body:
    {
        'items': [
            {'name': str, 'weight': float, 'value': float},
            ...
        ],
        'capacity': float
    }
    
    Returns:
        JSON response with:
        - success: bool, whether optimization was successful
        - result: dict, optimization result with selected items
        - chart_data: dict, data formatted for Chart.js visualization
        - error: str (optional), error message if optimization failed
    """
    try:
        # Get JSON data from request
        data = request.get_json()
        
        # Validate required fields
        if not data or 'items' not in data or 'capacity' not in data:
            return jsonify({
                'success': False,
                'error': 'Missing required fields: items and capacity'
            }), 400
        
        items = data['items']
        capacity = float(data['capacity'])
        
        # Validate items list
        if not items or len(items) == 0:
            return jsonify({
                'success': False,
                'error': 'Please add at least one cargo item'
            }), 400
        
        # Validate capacity
        if capacity <= 0:
            return jsonify({
                'success': False,
                'error': 'Capacity must be greater than 0'
            }), 400
        
        # Validate each item
        for item in items:
            if 'name' not in item or 'weight' not in item or 'value' not in item:
                return jsonify({
                    'success': False,
                    'error': 'Each item must have name, weight, and value'
                }), 400
            
            try:
                float(item['weight'])
                float(item['value'])
            except ValueError:
                return jsonify({
                    'success': False,
                    'error': 'Weight and value must be numeric'
                }), 400
            
            if float(item['weight']) <= 0 or float(item['value']) <= 0:
                return jsonify({
                    'success': False,
                    'error': 'Weight and value must be positive numbers'
                }), 400
        
        # Run the optimization algorithm
        result = knapsack_solver.solve(items, capacity)
        
        # Prepare chart data for frontend visualization
        chart_data = _prepare_chart_data(result, items)
        
        return jsonify({
            'success': True,
            'result': result,
            'chart_data': chart_data
        }), 200
    
    except Exception as e:
        # Handle unexpected errors
        return jsonify({
            'success': False,
            'error': f'An error occurred: {str(e)}'
        }), 500


@app.route('/sample-data', methods=['GET'])
def get_sample_data():
    """
    Route: GET /sample-data
    
    Returns sample cargo data for demonstration purposes.
    Users can load this data to quickly test the application.
    
    Returns:
        JSON response with sample items and capacity
    """
    sample_data = {
        'items': [
            {'name': 'Electronics Box', 'weight': 8, 'value': 450},
            {'name': 'Clothing Bundle', 'weight': 12, 'value': 200},
            {'name': 'Furniture Set', 'weight': 20, 'value': 300},
            {'name': 'Luxury Items', 'weight': 5, 'value': 400},
            {'name': 'Grocery Supplies', 'weight': 15, 'value': 180},
        ],
        'capacity': 40
    }
    return jsonify(sample_data), 200


def _prepare_chart_data(result, original_items):
    """
    Prepare data formatted for Chart.js visualization.
    
    Creates data structures for:
    1. Profit distribution pie chart
    2. Capacity usage bar chart
    3. Item value/weight comparison
    
    Args:
        result (dict): Optimization result from knapsack solver
        original_items (list): Original items provided by user
    
    Returns:
        dict: Chart data for frontend visualization
    """
    # Prepare pie chart data (profit distribution)
    selected_items = result['selected_items']
    item_names = [item['name'] for item in selected_items]
    item_profits = [item['actual_value'] for item in selected_items]
    
    # Generate colors for pie chart
    colors = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
        '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
        '#F8B88B', '#82E0AA', '#F5B7B1', '#A9DFBF'
    ]
    
    pie_chart_data = {
        'labels': item_names,
        'datasets': [{
            'data': item_profits,
            'backgroundColor': colors[:len(item_names)],
            'borderColor': '#fff',
            'borderWidth': 2
        }]
    }
    
    # Prepare bar chart data (capacity usage)
    capacity_data = {
        'labels': ['Cargo', 'Available Space'],
        'datasets': [{
            'label': 'Weight (units)',
            'data': [
                round(result['total_weight'], 2),
                round(result['remaining_capacity'], 2)
            ],
            'backgroundColor': ['#4ECDC4', '#E8F4F8'],
            'borderColor': ['#2C9E8F', '#B8D4DB'],
            'borderWidth': 2
        }]
    }
    
    # Prepare value/weight ratio chart
    ratio_labels = [item['name'] for item in selected_items]
    ratio_values = [item['ratio'] for item in selected_items]
    
    ratio_chart_data = {
        'labels': ratio_labels,
        'datasets': [{
            'label': 'Value per Unit Weight ($)',
            'data': ratio_values,
            'backgroundColor': '#45B7D1',
            'borderColor': '#2E8B9E',
            'borderWidth': 2
        }]
    }
    
    return {
        'profit_pie': pie_chart_data,
        'capacity_bar': capacity_data,
        'ratio_bar': ratio_chart_data
    }


@app.errorhandler(404)
def not_found(error):
    """
    Handle 404 Not Found errors.
    
    Args:
        error: The error object
    
    Returns:
        JSON response with error message
    """
    return jsonify({
        'success': False,
        'error': 'Endpoint not found'
    }), 404


@app.errorhandler(500)
def internal_error(error):
    """
    Handle 500 Internal Server errors.
    
    Args:
        error: The error object
    
    Returns:
        JSON response with error message
    """
    return jsonify({
        'success': False,
        'error': 'Internal server error'
    }), 500


if __name__ == '__main__':
    """
    Application entry point.
    
    Runs the Flask development server on localhost:5000
    with debug mode enabled for development purposes.
    
    For production, use a proper WSGI server like Gunicorn.
    """
    # Run development server
    app.run(
        host='127.0.0.1',  # Listen on localhost
        port=5001,          # Port number
        debug=True,         # Enable debug mode for development
        use_reloader=True   # Auto-reload on code changes
    )
