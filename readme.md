# Student Directory

A responsive web application that displays student information in an interactive card-based layout with real-time search functionality.

## Features

- **Search Functionality**: Filter students by name or address in real-time
- **Sorted Display**: Students are automatically sorted by CGPA (highest to lowest)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Clean UI**: Modern card-based layout with smooth shadows and rounded corners
- **Student Information**: Displays name, age, CGPA, address, and gender

## Project Structure

```
Task 2/
├── index.html          # Main HTML file
├── assests/
│   ├── script.js       # JavaScript logic for search and display
│   └── style.css       # CSS styling and responsive design
└── readme.md           # This file
```

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Flexbox layout, responsive design, media queries
- **JavaScript (ES6)**: Array methods, DOM manipulation, event listeners

## Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Task\ 2
   ```

2. Open the application:
   - Simply open `index.html` in your web browser

## Usage

1. **View All Students**: The page loads with all students sorted by CGPA
2. **Search Students**: 
   - Type in the search bar to filter by student name or address
   - The results update in real-time as you type
3. **View Student Details**: Each student card displays:
   - Name
   - Age
   - CGPA (Cumulative Grade Point Average)
   - Address

## Features in Detail

### Search Functionality
- Case-insensitive search
- Filters by both name and address
- Real-time updates as you type

### Sorting
- Students are pre-sorted by CGPA in descending order (highest first)

### Responsive Breakpoints
- **Desktop (> 768px)**: 4 cards per row
- **Tablet (768px and below)**: 2 cards per row
- **Mobile (480px and below)**: 1 card per row

## File Descriptions

### `index.html`
- Contains the main structure with navbar and container
- Links to external CSS and JavaScript files
- Search input field in the navigation bar

### `assests/style.css`
- Styling for navbar and search input
- Card layout using CSS Flexbox
- Media queries for responsive design
- Shadow and border-radius effects for modern appearance

### `assests/script.js`
- Student data array with sample data
- Sort functionality to arrange students by CGPA
- Search event listener for real-time filtering
- Dynamic DOM manipulation to display student cards

## Sample Data

The application includes 12 sample students with the following information:
- Names of Indian origin
- Ages ranging from 12 to 17 years
- CGPA scores from 7.5 to 9.3
- Locations: Hyderabad and Bangalore
- Gender information

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Add sorting options by name, age, or address
- Implement student deletion/addition functionality
- Add data persistence using LocalStorage
- Include filters for age ranges and CGPA thresholds
- Add export functionality (CSV, PDF)

## License

This project is open source and available under the MIT License.

## Author

Created as a student directory management project.
