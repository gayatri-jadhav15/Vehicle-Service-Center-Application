
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<h2>Customer Management</h2>
<p>Manage all registered customers.</p>

<!-- ADD CUSTOMER FORM -->

<div class="customer-section">

    <h2>Add New Customer</h2>
    <p>Enter customer details to register a new customer.</p>

    <form action="${pageContext.request.contextPath}/admin/customer/save"
          method="post"
          class="customer-form">

        <div class="form-group">
            <label>First Name</label>
            <input type="text" name="firstName" required>
        </div>

        <div class="form-group">
            <label>Middle Name</label>
            <input type="text" name="middleName">
        </div>

        <div class="form-group">
            <label>Last Name</label>
            <input type="text" name="lastName" required>
        </div>

        <div class="form-group">
            <label>Phone Number</label>
            <input type="text" name="phone1" required>
        </div>

        <div class="form-group">
            <label>Alternate Phone Number</label>
            <input type="text" name="phone2">
        </div>

        <div class="form-group">
            <label>Email</label>
            <input type="email" name="emailId" required>
        </div>

        <div class="form-group">
            <label>Date of Birth</label>
            <input type="date" name="dateOfBirth" required>
        </div>

        <div class="form-group">
            <label>Gender</label>
            <select name="gender" required>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
            </select>
        </div>

        <div class="form-group full-width">
            <button type="submit" class="save-btn">
                Save Customer
            </button>
        </div>

    </form>
</div>



<!-- CUSTOMER TABLE -->
<h3>Registered Customers</h3>

<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Action</th>
        </tr>
    </thead>

    <tbody>
        <c:forEach items="${customers}" var="customer">
            <tr>
                <td>${customer.customerId}</td>
                <td>${customer.firstName}</td>
                <td>${customer.lastName}</td>
                <td>${customer.phone1}</td>
                <td>${customer.emailId}</td>
                <td>${customer.gender}</td>

                <td>
                    <a href="${pageContext.request.contextPath}/admin/customer/edit/${customer.customerId}"
                       class="edit-btn">Edit</a>

                    <form action="${pageContext.request.contextPath}/admin/customer/delete/${customer.customerId}"
                          method="post"
                          style="display:inline;"
                          onsubmit="return confirm('Are you sure you want to delete this customer?');">

                        <button type="submit" class="delete-btn">Delete</button>
                    </form>
                </td>
            </tr>
        </c:forEach>
    </tbody>
</table>
