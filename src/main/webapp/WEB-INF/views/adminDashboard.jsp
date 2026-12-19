<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<title>Admin Dashboard | AutoCare</title>

<link rel="stylesheet"
href="${pageContext.request.contextPath}/css/style.css">

</head>

<body>

<nav class="navbar">

    <div class="logo">AUTO<span>CARE</span></div>

    <div class="nav-links">
        <span>Administration Panel</span>

        <a href="${pageContext.request.contextPath}/logout"
           class="logout-btn">Logout</a>
    </div>

</nav>


<div class="dashboard-layout">

    <!-- SIDEBAR -->
    <aside class="sidebar">

        <h3>MAIN MENU</h3>

        <a href="${pageContext.request.contextPath}/adminDashboard"
           class="side-link ${section == 'customers' ? '' : 'active'}">
           ▣ Dashboard
        </a>

        <a href="${pageContext.request.contextPath}/adminDashboard?section=customers"
           class="side-link ${section == 'customers' ? 'active' : ''}">
           👥 Customers
        </a>

        <a href="${pageContext.request.contextPath}/adminDashboard?section=vehicles"
           class="side-link ${section == 'vehicles' ? 'active' : ''}">
           🚗 Vehicles
       </a>

        <a href="${pageContext.request.contextPath}/adminDashboard?section=serviceJobCards"
           class="side-link ${section == 'serviceJobCards' ? 'active' : ''}">
           🔧 Service Job Cards
        </a>

        
      <a href="${pageContext.request.contextPath}/adminDashboard?section=employees"
         class="side-link ${section == 'employees' ? 'active' : ''}">
         👨‍💼 Employee Management
     </a>
        

      <a href="${pageContext.request.contextPath}/adminDashboard?section=departments"
         class="side-link ${section == 'departments' ? 'active' : ''}">
         🏢 Department Management
      </a>

        <a href="${pageContext.request.contextPath}/adminDashboard?section=salaries"
           class="side-link ${section == 'salaries' ? 'active' : ''}">
            💰 Salary Management
        </a>

        <a href="${pageContext.request.contextPath}/adminDashboard?section=addresses"
           class="side-link ${section == 'addresses' ? 'active' : ''}">
               📍 Address Management
       </a>

       <a href="${pageContext.request.contextPath}/adminDashboard?section=admins"
          class="side-link ${section == 'admins' ? 'active' : ''}">
          ⚙ Admin Management
       </a>

    </aside>


    <!-- MAIN CONTENT -->
    <main class="dashboard-content">

        <!-- COMMON DASHBOARD HEADER -->
        <div class="dashboard-header">

            <div>
                <h1>Admin Dashboard</h1>
                <p>Welcome back! Manage your vehicle service center.</p>
            </div>

            <div class="user-info">
                Admin: <strong>${sessionScope.username}</strong>
            </div>

        </div>


        <!-- DYNAMIC CONTENT -->
        <c:choose>

           <c:when test="${section == 'customers'}">

             <jsp:include page="modules/customer.jsp" />

            </c:when>
           
           <c:when test="${section == 'vehicles'}">
             <jsp:include page="modules/vehicle.jsp" />
           </c:when>
           
           <c:when test="${section == 'serviceJobCards'}">
             <jsp:include page="modules/serviceJobCard.jsp" />
           </c:when>
           
           
           <c:when test="${section == 'employees'}">
             <jsp:include page="modules/employee.jsp" />
           </c:when>
           
           
           <c:when test="${section == 'salaries'}">
              <jsp:include page="modules/salary.jsp" />
           </c:when>
           
          <c:when test="${section == 'addresses'}">
              <jsp:include page="modules/address.jsp" />
          </c:when>
          
         <c:when test="${section == 'departments'}">
             <jsp:include page="modules/department.jsp" />
         </c:when>
         
         <c:when test="${section == 'admins'}">
             <jsp:include page="modules/admin.jsp" />
         </c:when>
         <c:otherwise>

                <div class="stats-grid">

                    <div class="stat-card">
                        <small>Customer Management</small>
                        <h2>Customers</h2>
                    </div>

                    <div class="stat-card">
                        <small>Vehicle Management</small>
                        <h2>Vehicles</h2>
                    </div>

                    <div class="stat-card">
                        <small>Service Management</small>
                        <h2>Job Cards</h2>
                    </div>

                </div>


                <h2 class="content-title" id="modules">
                    Manage Your Application
                </h2>


                <div class="module-grid">

                    <div class="module-card">
                        <div class="module-icon">👥</div>
                        <h3>Customer Management</h3>
                        <p>Manage customer information and records.</p>
                    </div>

                    <div class="module-card">
                        <div class="module-icon">🚘</div>
                        <h3>Vehicle Management</h3>
                        <p>Maintain vehicle details and customer vehicles.</p>
                    </div>

                    <div class="module-card">
                        <div class="module-icon">🔧</div>
                        <h3>Service Job Cards</h3>
                        <p>Manage vehicle service details and job cards.</p>
                    </div>

                    <div class="module-card">
                        <div class="module-icon">👨‍💼</div>
                        <h3>Employee Management</h3>
                        <p>Manage employee details and information.</p>
                    </div>

                    <div class="module-card">
                        <div class="module-icon">🏢</div>
                        <h3>Department Management</h3>
                        <p>Organize and manage company departments.</p>
                    </div>

                    <div class="module-card">
                        <div class="module-icon">💰</div>
                        <h3>Salary Management</h3>
                        <p>Maintain employee salary records.</p>
                    </div>

                    <div class="module-card">
                        <div class="module-icon">📍</div>
                        <h3>Address Management</h3>
                        <p>Maintain employee and admin address details.</p>
                    </div>

                    <div class="module-card">
                        <div class="module-icon">⚙️</div>
                        <h3>Admin Management</h3>
                        <p>Manage administrator information.</p>
                    </div>

                    <div class="module-card">
                        <div class="module-icon">🔐</div>
                        <h3>Login Management</h3>
                        <p>Manage application login accounts.</p>
                    </div>

                </div>

            </c:otherwise>

        </c:choose>

    </main>

</div>

</body>
</html>
