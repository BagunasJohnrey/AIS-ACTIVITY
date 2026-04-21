export const create = async (userProfile) => {
    const transformedProfile = {
        name: userProfile.firstName + " " + userProfile.lastName,
        birthdate: userProfile.dob,
        address: userProfile.address,
        "program": userProfile.course + " " + userProfile.major,
        "studentStatus": userProfile.status
    }

    console.log(transformedProfile); 

    const response = await fetch(`https://ais-simulated-legacy.onrender.com/api/students`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transformedProfile)
    });

    return await response.json();
}