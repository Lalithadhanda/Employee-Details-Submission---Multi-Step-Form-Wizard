public with sharing class EmployeeWizardController {
    @AuraEnabled
     public static void submitEmployee(Map<string, object> emp){
        Employee__c e = new Employee__c();
        e.FirstName__c = (String) emp.get('firstName');
        e.LastName__c = (String) emp.get('lastName');
        e.Email__c = (String) emp.get('email');
        e.Department__c = (String) emp.get('department');
        e.Designation__c = (String )emp.get('designation');
        insert e;
        
    }
}