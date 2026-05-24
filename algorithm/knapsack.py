"""
Fractional Knapsack Algorithm Implementation

This module implements the Fractional Knapsack Algorithm using a greedy approach.
The algorithm finds the optimal combination of cargo items that maximizes profit
while considering the truck's capacity constraints.

Time Complexity: O(n log n)
Space Complexity: O(n)
"""


class FractionalKnapsack:
    """
    A class to solve the Fractional Knapsack problem using greedy method.
    
    In the Fractional Knapsack problem, items can be fractionally taken,
    unlike the 0/1 knapsack problem where items are either completely taken or not.
    
    Algorithm Steps:
    1. Calculate value-to-weight ratio for each item
    2. Sort items by ratio in descending order
    3. Greedily select items starting with highest ratio
    4. For the last item, take only the fraction that fits
    """
    
    def __init__(self):
        """
        Initialize the FractionalKnapsack solver.
        
        Instance Variables:
        - selected_items: List to store selected cargo items with fractions
        - total_profit: Total profit from selected items
        - total_weight: Total weight of selected items
        """
        self.selected_items = []
        self.total_profit = 0.0
        self.total_weight = 0.0
    
    def solve(self, items, capacity):
        """
        Solve the Fractional Knapsack problem.
        
        Args:
            items (list): List of dictionaries with keys:
                         - 'name': str, item name
                         - 'weight': float, item weight
                         - 'value': float, item value/profit
            
            capacity (float): Maximum weight capacity of the knapsack/truck
        
        Returns:
            dict: Dictionary containing:
                  - 'selected_items': List of selected items with fractions
                  - 'total_profit': Total profit achieved
                  - 'total_weight': Total weight used
                  - 'remaining_capacity': Unused capacity
                  - 'efficiency': Profit per unit weight
        """
        # Validate inputs
        if not items or capacity <= 0:
            return self._return_empty_result(capacity)
        
        # Reset previous results
        self.selected_items = []
        self.total_profit = 0.0
        self.total_weight = 0.0
        
        # Calculate value-to-weight ratio for each item
        # This ratio determines the priority of selection
        items_with_ratio = []
        for item in items:
            ratio = item['value'] / item['weight']  # Calculate profit per unit weight
            items_with_ratio.append({
                'name': item['name'],
                'weight': item['weight'],
                'value': item['value'],
                'ratio': ratio
            })
        
        # Sort items by ratio in descending order (highest ratio first)
        # Time Complexity: O(n log n)
        items_with_ratio.sort(key=lambda x: x['ratio'], reverse=True)
        
        # Greedily select items
        # Iterate through sorted items and add them to knapsack
        remaining_capacity = capacity
        
        for item in items_with_ratio:
            if remaining_capacity <= 0:
                # Knapsack is full, stop adding items
                break
            
            if item['weight'] <= remaining_capacity:
                # Item fits completely
                # Add full item to knapsack
                self.selected_items.append({
                    'name': item['name'],
                    'weight': item['weight'],
                    'value': item['value'],
                    'fraction': 1.0,  # Full item (100%)
                    'ratio': item['ratio'],
                    'actual_value': item['value'],
                    'actual_weight': item['weight']
                })
                
                # Update totals
                self.total_weight += item['weight']
                self.total_profit += item['value']
                remaining_capacity -= item['weight']
            else:
                # Item is too large to fit completely
                # Take a fraction of this item
                fraction = remaining_capacity / item['weight']  # Calculate fraction
                actual_value = fraction * item['value']  # Profit from fraction
                
                self.selected_items.append({
                    'name': item['name'],
                    'weight': item['weight'],
                    'value': item['value'],
                    'fraction': fraction,  # Fractional part (0-1)
                    'ratio': item['ratio'],
                    'actual_value': actual_value,
                    'actual_weight': remaining_capacity
                })
                
                # Update totals
                self.total_weight += remaining_capacity
                self.total_profit += actual_value
                remaining_capacity = 0
                # Knapsack is now full, exit loop
                break
        
        # Calculate efficiency (profit per unit weight)
        efficiency = (self.total_profit / self.total_weight 
                     if self.total_weight > 0 else 0)
        
        # Return formatted result
        return {
            'selected_items': self.selected_items,
            'total_profit': round(self.total_profit, 2),
            'total_weight': round(self.total_weight, 2),
            'used_capacity': round(self.total_weight, 2),
            'remaining_capacity': round(capacity - self.total_weight, 2),
            'capacity': capacity,
            'efficiency': round(efficiency, 2),
            'success': True
        }
    
    def _return_empty_result(self, capacity):
        """
        Return an empty result structure for invalid inputs.
        
        Args:
            capacity (float): Knapsack capacity
        
        Returns:
            dict: Empty result dictionary
        """
        return {
            'selected_items': [],
            'total_profit': 0.0,
            'total_weight': 0.0,
            'used_capacity': 0.0,
            'remaining_capacity': capacity,
            'capacity': capacity,
            'efficiency': 0.0,
            'success': False
        }


# Example usage and testing
if __name__ == "__main__":
    # Sample test case
    sample_items = [
        {'name': 'Gold Bar', 'weight': 10, 'value': 500},
        {'name': 'Silver Bar', 'weight': 8, 'value': 300},
        {'name': 'Diamond', 'weight': 5, 'value': 450},
        {'name': 'Copper Ore', 'weight': 15, 'value': 200},
    ]
    
    # Create solver instance
    solver = FractionalKnapsack()
    
    # Solve for capacity of 20 units
    result = solver.solve(sample_items, capacity=20)
    
    # Print results
    print("Fractional Knapsack Solution")
    print("=" * 50)
    print(f"Total Profit: ${result['total_profit']}")
    print(f"Total Weight: {result['total_weight']} units")
    print(f"Remaining Capacity: {result['remaining_capacity']} units")
    print(f"Efficiency: ${result['efficiency']} per unit")
    print("\nSelected Items:")
    for item in result['selected_items']:
        print(f"  - {item['name']}: {item['fraction']*100:.1f}% "
              f"(Weight: {item['actual_weight']}, Value: ${item['actual_value']:.2f})")
