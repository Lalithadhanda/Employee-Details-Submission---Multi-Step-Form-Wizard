 🧩 Multi-Step Employee Form — Lightning Web Components (LWC)

### 📖 Project Overview
This project is a **Multi-Step Employee Form** built using **Salesforce Lightning Web Components (LWC)**.  
It demonstrates how to handle **multi-screen data collection**, **custom events**, and **parent-child component communication** efficiently within the Salesforce platform.

---

### ⚙️ Components Used
1. **employeeStep1** – Captures basic employee information such as name, email, and department.  
2. **employeeStep2** – Captures job-related details like designation and experience.  
3. **employeeStep3** – Displays a summary of the collected data and confirms submission.

---

###  Key Concepts Implemented
- **Parent–Child Communication:**  
  Used `@api` decorators and **Custom Events** (`dispatchEvent`) to pass data between steps.
  
- **Data Handling:**  
  Each step updates the main form data object using JavaScript event handling.

- **connectedCallback():**  
  Used to fetch or initialize step data when a component loads.

- **Dynamic Step Navigation:**  
  Used a tracked variable to control which step is displayed, creating a wizard-style flow.

  How It Works
1. The user fills data in **Step 1** → data passed to parent.
2. Moves to **Step 2** → updates additional details.
3. **Step 3** displays all combined data and final submission confirmation.
4. The form can be easily extended to save data to Salesforce objects via Apex.

