// export const getStudentById = async (id) => {
//     // Fetch ALL students since the specific /:id endpoint is missing on Render
//     const response = await fetch(`https://ais-simulated-legacy.onrender.com/api/students`, {
//         method: 'GET',
//         headers: { 'Content-Type': 'application/json' }
//     });
    
//     const allStudents = await response.json();

//     // Filter the array to find the matching ID
//     const studentProfile = allStudents.find(student => student._id === id);

//     if (!studentProfile) {
//         throw new Error(`Student with ID ${id} not found in the legacy database.`);
//     }

//     return studentProfile;
// };

export const getStudentById = async (id) => {
    // Make a direct request to the legacy system's specific ID endpoint
    const response = await fetch(`https://ais-simulated-legacy.onrender.com/api/students/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    });
    
    // Check if the legacy system returned an error (like a 404 Not Found)
    if (!response.ok) {
        throw new Error(`Student with ID ${id} not found in the legacy database.`);
    }

    // Return the single student object directly
    return await response.json();
};