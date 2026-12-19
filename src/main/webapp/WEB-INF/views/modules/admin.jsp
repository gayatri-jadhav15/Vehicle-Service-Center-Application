
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<div class="customer-section">

    <h2>Admin Management</h2>

    <!-- Add Admin Form -->

    <h3>Add New Admin</h3>

    <form action="${pageContext.request.contextPath}/admin/admin/save"
          method="post" class="customer-form">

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
            <label>Phone Number 1</label>
            <input type="text" name="phone1" required>
        </div>

        <div class="form-group">
            <label>Phone Number 2</label>
            <input type="text" name="phone2">
        </div>

        <div class="form-group">
            <label>Email ID</label>
            <input type="email" name="email" required>
        </div>

        <div class="form-group">
            <label>Date Of Birth</label>
            <input type="date" name="dob" required>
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

        <!-- Login Dropdown -->

        <div class="form-group">
            <label>Login Account</label>

            <select name="loginId" required>
                <option value="">Select Admin Login</option>

                <c:forEach items="${loginList}" var="login">

                    <c:if test="${login.loginType eq 'Admin' or login.loginType eq 'admin'}">

                        <option value="${login.loginId}">
                            ${login.username}
                        </option>

                    </c:if>

                </c:forEach>

            </select>
        </div>

        <div class="full-width">
            <button type="submit" class="save-btn">
                Save Admin
            </button>
        </div>

    </form>

    <!-- Admin Records -->

    <h3>Admin Records</h3>

    <table>

        <thead>
            <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Gender</th>
                <th>Login</th>
                <th>Action</th>
            </tr>
        </thead>

        <tbody>

            <c:forEach items="${adminList}" var="admin">

                <tr>

                    <td>${admin.adminId}</td>

                    <td>${admin.firstName}</td>

                    <td>${admin.lastName}</td>

                    <td>${admin.phone1}</td>

                    <td>${admin.email}</td>

                    <td>${admin.gender}</td>

                    <td>${admin.login.username}</td>

                    <td>

                        <a href="${pageContext.request.contextPath}/admin/admin/edit/${admin.adminId}"
                           class="edit-btn">
                            Edit
                        </a>

                        <form action="${pageContext.request.contextPath}/admin/admin/delete/${admin.adminId}"
                              method="post"
                              style="display:inline;">

                             <button type="submit"
                                     class="delete-btn"
                                     onclick="return confirm('Are you sure you want to delete this admin?');">
                                 Delete
                             </button>

                         </form>

                    </td>

                </tr>

            </c:forEach>

        </tbody>

    </table>

</div>
