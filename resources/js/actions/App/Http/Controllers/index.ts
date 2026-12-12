import HomeController from './HomeController';
import BusinessController from './BusinessController';
import DashboardController from './DashboardController';
import MeController from './MeController';
import IncomeController from './IncomeController';
import ExpenseCategoryController from './ExpenseCategoryController';
import TransactionController from './TransactionController';
import ExpenseController from './ExpenseController';
import OwnerTransactionController from './OwnerTransactionController';
import StaffController from './StaffController';
import StaffPaymentController from './StaffPaymentController';
import ClosingController from './ClosingController';
import ReportController from './ReportController';
import LocaleController from './LocaleController';
import Settings from './Settings';

const Controllers = {
    HomeController: Object.assign(HomeController, HomeController),
    BusinessController: Object.assign(BusinessController, BusinessController),
    DashboardController: Object.assign(
        DashboardController,
        DashboardController,
    ),
    MeController: Object.assign(MeController, MeController),
    IncomeController: Object.assign(IncomeController, IncomeController),
    ExpenseCategoryController: Object.assign(
        ExpenseCategoryController,
        ExpenseCategoryController,
    ),
    TransactionController: Object.assign(
        TransactionController,
        TransactionController,
    ),
    ExpenseController: Object.assign(ExpenseController, ExpenseController),
    OwnerTransactionController: Object.assign(
        OwnerTransactionController,
        OwnerTransactionController,
    ),
    StaffController: Object.assign(StaffController, StaffController),
    StaffPaymentController: Object.assign(
        StaffPaymentController,
        StaffPaymentController,
    ),
    ClosingController: Object.assign(ClosingController, ClosingController),
    ReportController: Object.assign(ReportController, ReportController),
    LocaleController: Object.assign(LocaleController, LocaleController),
    Settings: Object.assign(Settings, Settings),
};

export default Controllers;
