
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<div class="customer-section">

    <h2>Address Management</h2>

    <p class="address-subtitle">
        Manage employee and administrator addresses.
    </p>

    <!-- ADDRESS MANAGEMENT BUTTONS -->

    <div class="address-menu">

        <a href="${pageContext.request.contextPath}/adminDashboard?section=addresses&addressType=employee"
           class="address-btn employee-btn ${addressType == 'employee' ? 'active' : ''}">

            <span class="address-icon">EMP</span>

            <span class="address-btn-content">
                <strong>Employee Address</strong>
                <small>Manage employee addresses</small>
            </span>

        </a>

        <a href="${pageContext.request.contextPath}/adminDashboard?section=addresses&addressType=admin"
           class="address-btn admin-btn ${addressType == 'admin' ? 'active' : ''}">

            <span class="address-icon">ADM</span>

            <span class="address-btn-content">
                <strong>Admin Address</strong>
                <small>Manage admin addresses</small>
            </span>

        </a>

    </div>


    <!-- EMPLOYEE ADDRESS MANAGEMENT -->

    <c:if test="${addressType == 'employee'}">

        <div class="address-heading">
            <h3>Employee Address Management</h3>
            <p>Add, view, update and delete employee addresses.</p>
        </div>

        <!-- EMPLOYEE ADD FORM -->

        <div class="address-card">

            <div class="address-card-header">
                <h3>+ Add Employee Address</h3>
                <p>Enter employee address information below.</p>
            </div>

            <form action="${pageContext.request.contextPath}/admin/address/save"
                  method="post">

                <div class="address-form-grid">

                    <div class="form-group">
                        <label>Select Employee</label>

                        <select name="employeeId" required>
                            <option value="">-- Select Employee --</option>

                            <c:forEach items="${employeeList}" var="emp">
                                <option value="${emp.employeeId}">
                                    ${emp.firstName} ${emp.lastName}
                                    (ID: ${emp.employeeId})
                                </option>
                            </c:forEach>

                        </select>
                    </div>

                    <div class="form-group">
                        <label>Address Details</label>
                        <input type="text" name="addressDetails"
                               placeholder="Enter complete address" required>
                    </div>

                    <div class="form-group">
                        <label>City / Town</label>
                        <input type="text" name="cityTown"
                               placeholder="Enter city or town" required>
                    </div>

                    <div class="form-group">
                        <label>Taluka</label>
                        <input type="text" name="taluka"
                               placeholder="Enter taluka">
                    </div>

                    <div class="form-group">
                        <label>State</label>
                        <input type="text" name="state"
                               placeholder="Enter state" required>
                    </div>

                    <div class="form-group">
                        <label>Country</label>
                        <input type="text" name="country"
                               placeholder="Enter country" required>
                    </div>

                    <div class="form-group">
                        <label>Pincode</label>
                        <input type="text" name="pincode"
                               placeholder="Enter pincode" required>
                    </div>

                </div>

                <button type="submit" class="address-save-btn">
                    Save Employee Address
                </button>

            </form>

        </div>

        <!-- EMPLOYEE ADDRESS TABLE -->

        <div class="address-list-heading">
            <h3>Employee Address List</h3>
        </div>

        <div class="address-table-container">

            <table class="address-table">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Employee</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>Taluka</th>
                        <th>State</th>
                        <th>Country</th>
                        <th>Pincode</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    <c:forEach items="${addresses}" var="addr">

                        <c:if test="${not empty addr.employee}">

                            <tr>
                                <td>${addr.addressId}</td>

                                <td>
                                    ${addr.employee.firstName}
                                    ${addr.employee.lastName}
                                </td>

                                <td>${addr.addressDetails}</td>
                                <td>${addr.cityTown}</td>
                                <td>${addr.taluka}</td>
                                <td>${addr.state}</td>
                                <td>${addr.country}</td>
                                <td>${addr.pincode}</td>

                                <td class="address-actions">

                                    <a href="${pageContext.request.contextPath}/admin/address/edit/${addr.addressId}"
                                       class="address-edit-btn">
                                        Edit
                                    </a>

                                    <a href="${pageContext.request.contextPath}/admin/address/delete/${addr.addressId}"
                                       class="address-delete-btn"
                                       onclick="return confirm('Are you sure you want to delete this address?')">
                                        Delete
                                    </a>

                                </td>
                            </tr>

                        </c:if>

                    </c:forEach>

                </tbody>

            </table>

        </div>

    </c:if>


    <!-- ADMIN ADDRESS MANAGEMENT -->

    <c:if test="${addressType == 'admin'}">

        <div class="address-heading">
            <h3>Admin Address Management</h3>
            <p>Add, view, update and delete administrator addresses.</p>
        </div>

        <!-- ADMIN ADD FORM -->

        <div class="address-card">

            <div class="address-card-header">
                <h3>+ Add Admin Address</h3>
                <p>Enter administrator address information below.</p>
            </div>

            <form action="${pageContext.request.contextPath}/admin/address/saveAdmin"
                  method="post">

                <div class="address-form-grid">

                    <div class="form-group">
                        <label>Select Admin</label>

                        <select name="adminId" required>
                            <option value="">-- Select Admin --</option>

                            <c:forEach items="${adminList}" var="admin">
                                <option value="${admin.adminId}">
                                    ${admin.firstName} ${admin.lastName}
                                </option>
                            </c:forEach>

                        </select>
                    </div>

                    <div class="form-group">
                        <label>Address Details</label>
                        <input type="text" name="addressDetails"
                               placeholder="Enter complete address" required>
                    </div>

                    <div class="form-group">
                        <label>City / Town</label>
                        <input type="text" name="cityTown"
                               placeholder="Enter city or town" required>
                    </div>

                    <div class="form-group">
                        <label>Taluka</label>
                        <input type="text" name="taluka"
                               placeholder="Enter taluka">
                    </div>

                    <div class="form-group">
                        <label>State</label>
                        <input type="text" name="state"
                               placeholder="Enter state" required>
                    </div>

                    <div class="form-group">
                        <label>Country</label>
                        <input type="text" name="country"
                               placeholder="Enter country" required>
                    </div>

                    <div class="form-group">
                        <label>Pincode</label>
                        <input type="text" name="pincode"
                               placeholder="Enter pincode" required>
                    </div>

                </div>

                <button type="submit" class="address-save-btn">
                    Save Admin Address
                </button>

            </form>

        </div>

        <!-- ADMIN ADDRESS TABLE -->

        <div class="address-list-heading">
            <h3>Admin Address List</h3>
        </div>

        <div class="address-table-container">

            <table class="address-table">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Admin</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>Taluka</th>
                        <th>State</th>
                        <th>Country</th>
                        <th>Pincode</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    <c:forEach items="${addresses}" var="addr">

                        <c:if test="${not empty addr.admin}">

                            <tr>
                                <td>${addr.addressId}</td>

                                <td>
                                    ${addr.admin.firstName}
                                    ${addr.admin.lastName}
                                </td>

                                <td>${addr.addressDetails}</td>
                                <td>${addr.cityTown}</td>
                                <td>${addr.taluka}</td>
                                <td>${addr.state}</td>
                                <td>${addr.country}</td>
                                <td>${addr.pincode}</td>

                                <td class="address-actions">

                                    <a href="${pageContext.request.contextPath}/admin/address/editAdmin/${addr.addressId}"
                                       class="address-edit-btn">
                                        Edit
                                    </a>

                                    <a href="${pageContext.request.contextPath}/admin/address/delete/${addr.addressId}"
                                       class="address-delete-btn"
                                       onclick="return confirm('Are you sure you want to delete this address?')">
                                        Delete
                                    </a>

                                </td>
                            </tr>

                        </c:if>

                    </c:forEach>

                </tbody>

            </table>

        </div>

    </c:if>

</div>
