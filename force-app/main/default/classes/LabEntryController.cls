public with sharing class LabEntryController {

    @AuraEnabled(cacheable=true)
    public static List<Student__c> getStudents() {
        return [SELECT Id, Name FROM Student__c];
    }

    @AuraEnabled(cacheable=true)
    public static List<Laboratory__c> getLabs() {
        return [SELECT Id, Name FROM Laboratory__c];
    }

    @AuraEnabled(cacheable=true)
    public static List<Lab_Entry_Log__c> getLogs() {
        return [
            SELECT Id, Name, Entry_Time__c, Exit_Time__c, 
                   Total_Hours__c,
                   Student__r.Name,
                   Laboratory__r.Name
            FROM Lab_Entry_Log__c
            ORDER BY CreatedDate DESC
        ];
    }

    @AuraEnabled
    public static void createEntry(Id studentId, Id labId) {
        Lab_Entry_Log__c log = new Lab_Entry_Log__c(
            Student__c = studentId,
            Laboratory__c = labId,
            Entry_Time__c = System.now()
        );
        insert log;
    }

    @AuraEnabled
    public static void exitLab(Id logId) {
        Lab_Entry_Log__c log = [SELECT Id FROM Lab_Entry_Log__c WHERE Id = :logId LIMIT 1];
        log.Exit_Time__c = System.now();
        update log;
    }
}
