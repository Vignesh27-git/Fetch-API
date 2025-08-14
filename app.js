
        const userContainer = document.getElementById('userContainer');
        const errorMessage = document.getElementById('errorMessage');

        async function fetchUsers() {
            userContainer.innerHTML = ""; // Clear old data
            errorMessage.textContent = ""; // Clear errors
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const users = await response.json();

                users.forEach(user => {
                    const card = document.createElement('div');
                    card.classList.add('user-card');
                    card.innerHTML = `
                        <h2>${user.name}</h2>
                        <p><strong>Email:</strong> ${user.email}</p>
                        <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
                    `;
                    userContainer.appendChild(card);
                });

            } catch (error) {
                console.error("Error fetching users:", error);
                errorMessage.textContent = "Failed to fetch data. Please check your internet connection.";
            }
        }

        // Load users on page load
        fetchUsers();
