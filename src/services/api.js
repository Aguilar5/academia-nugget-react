// Simulación de datos con localStorage
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Estado inicial
let mockParentData = {
    students: [
        { id: 1, name: 'MATEO PÉREZ', category: 'Infantil', number: '8', status: 'Pagado', lastPayment: 'Oct 2024', amount: 1200 },
        { id: 2, name: 'SANTIAGO PÉREZ', category: 'Infantil', number: '23', status: 'Adeudo', debtMonths: 'Sep, Oct 2024', amount: 1500 }
    ],
    payments: [
        { id: 101, date: '15/09/2024', student: 'MATEO PÉREZ', concept: 'SEPTIEMBRE 2024', amount: 1200, status: 'Aprobado' },
        { id: 102, date: '08/10/2024', student: 'SANTIAGO PÉREZ', concept: 'OCTUBRE 2024', amount: 1200, status: 'Pendiente' }
    ],
    totalDebt: 1500,
    totalPaid: 1200,
    totalPending: 1200
};

let mockAdminData = {
    kpis: { income: 12450, activeStudents: 24, pendingValidations: 1 },
    validations: [
        { id: 102, date: '08/10/2024', parent: 'Familia Pérez', student: 'SANTIAGO PÉREZ', concept: 'OCTUBRE 2024', amount: 1200 }
    ],
    associatedAccounts: [
        { email: 'padre@nuggets.com', parent: 'Familia Pérez', student: 'MATEO PÉREZ, SANTIAGO PÉREZ', phone: '55-1234-5678' }
    ],
    debtors: [
        { parent: 'Familia Pérez', debt: 1500, days: 30, phone: '525512345678' }
    ],
    totalDebt: 1500,
    debtorCount: 1
};

// Inicializar localStorage
const initializeData = () => {
    if (!localStorage.getItem('nuggets_parent_data')) {
        localStorage.setItem('nuggets_parent_data', JSON.stringify(mockParentData));
    }
    if (!localStorage.getItem('nuggets_admin_data')) {
        localStorage.setItem('nuggets_admin_data', JSON.stringify(mockAdminData));
    }
};

initializeData();

export const api = {
    login: async (email, password) => {
        await delay(800);
        if (email === 'admin@nuggets.com' && password === '123456') {
            return { id: 1, name: 'Admin Principal', role: 'admin', email };
        }
        if (email === 'padre@nuggets.com' && password === '123456') {
            return { id: 2, name: 'Familia Pérez', role: 'parent', email };
        }
        throw new Error('Correo o contraseña incorrectos');
    },

    getParentData: async () => {
        await delay(300);
        const data = localStorage.getItem('nuggets_parent_data');
        return JSON.parse(data);
    },

    getAdminData: async () => {
        await delay(300);
        const data = localStorage.getItem('nuggets_admin_data');
        return JSON.parse(data);
    },

    registerStudent: async (studentData) => {
        await delay(600);
        const parentData = JSON.parse(localStorage.getItem('nuggets_parent_data'));
        const adminData = JSON.parse(localStorage.getItem('nuggets_admin_data'));
        
        const newName = `${studentData.nombres} ${studentData.apellidos}`.toUpperCase();
        
        const newStudent = {
            id: Date.now(),
            name: newName,
            category: studentData.grado || 'Nuevo Ingreso',
            number: Math.floor(Math.random() * 99) + 1,
            status: 'Pagado',
            lastPayment: 'Recién inscrito',
            amount: 1200
        };
        
        parentData.students.push(newStudent);
        
        let account = adminData.associatedAccounts.find(acc => acc.email === 'padre@nuggets.com');
        if (account) {
            account.student += `, ${newName}`;
        } else {
            adminData.associatedAccounts.push({
                email: 'padre@nuggets.com',
                parent: studentData.nombrePadre || 'Familia Pérez',
                student: newName,
                phone: studentData.telefonoPadre || '55-0000-0000'
            });
        }
        
        adminData.kpis.activeStudents += 1;
        
        localStorage.setItem('nuggets_parent_data', JSON.stringify(parentData));
        localStorage.setItem('nuggets_admin_data', JSON.stringify(adminData));
        
        return { success: true, student: newStudent };
    },

    submitPayment: async (paymentData) => {
        await delay(800);
        const parentData = JSON.parse(localStorage.getItem('nuggets_parent_data'));
        const adminData = JSON.parse(localStorage.getItem('nuggets_admin_data'));
        
        const paymentId = Date.now();
        const dateStr = new Date().toLocaleDateString('es-MX');

        const newPayment = {
            id: paymentId,
            date: dateStr,
            student: paymentData.studentName,
            concept: paymentData.concept,
            amount: 1200,
            status: 'Pendiente'
        };
        
        parentData.payments.unshift(newPayment);
        parentData.totalPending += 1200;

        const studentIndex = parentData.students.findIndex(s => s.id == paymentData.studentId);
        if(studentIndex !== -1 && parentData.students[studentIndex].status === 'Adeudo') {
            parentData.students[studentIndex].status = 'En Revisión';
            parentData.totalDebt = Math.max(0, parentData.totalDebt - 1200);
        }

        adminData.validations.unshift({
            id: paymentId,
            date: dateStr,
            parent: 'Familia Pérez',
            student: paymentData.studentName,
            concept: paymentData.concept,
            amount: 1200
        });
        adminData.kpis.pendingValidations += 1;

        localStorage.setItem('nuggets_parent_data', JSON.stringify(parentData));
        localStorage.setItem('nuggets_admin_data', JSON.stringify(adminData));

        return { success: true };
    },

    processPayment: async (paymentId, action) => {
        await delay(600);
        const parentData = JSON.parse(localStorage.getItem('nuggets_parent_data'));
        const adminData = JSON.parse(localStorage.getItem('nuggets_admin_data'));
        
        const valIndex = adminData.validations.findIndex(v => v.id == paymentId);
        if(valIndex !== -1) {
            adminData.validations.splice(valIndex, 1);
            adminData.kpis.pendingValidations = Math.max(0, adminData.kpis.pendingValidations - 1);
        }

        const parentPayIndex = parentData.payments.findIndex(p => p.id == paymentId);
        if(parentPayIndex !== -1) {
            const payment = parentData.payments[parentPayIndex];
            payment.status = action === 'approve' ? 'Aprobado' : 'Rechazado';
            
            if (action === 'approve') {
                parentData.totalPending = Math.max(0, parentData.totalPending - payment.amount);
                parentData.totalPaid += payment.amount;
                adminData.kpis.income += payment.amount;
                
                const student = parentData.students.find(s => s.name === payment.student);
                if(student) {
                    student.status = 'Pagado';
                    student.lastPayment = payment.concept;
                }
            }
        }

        localStorage.setItem('nuggets_parent_data', JSON.stringify(parentData));
        localStorage.setItem('nuggets_admin_data', JSON.stringify(adminData));

        return { success: true };
    }
};