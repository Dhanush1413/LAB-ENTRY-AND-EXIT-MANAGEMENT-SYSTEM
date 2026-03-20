import { LightningElement, wire, track } from 'lwc';
import getStudents from '@salesforce/apex/LabEntryController.getStudents';
import getLabs from '@salesforce/apex/LabEntryController.getLabs';
import getLogs from '@salesforce/apex/LabEntryController.getLogs';
import createEntry from '@salesforce/apex/LabEntryController.createEntry';
import exitLab from '@salesforce/apex/LabEntryController.exitLab';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class LabEntryManager extends LightningElement {

    @track studentOptions = [];
    @track labOptions = [];
    @track logs;
    selectedStudent;
    selectedLab;
    wiredLogs;

    columns = [
        { label: 'Log Number', fieldName: 'Name' },
        { label: 'Student', fieldName: 'studentName' },
        { label: 'Laboratory', fieldName: 'labName' },
        { label: 'Entry Time', fieldName: 'Entry_Time__c', type: 'date' },
        { label: 'Exit Time', fieldName: 'Exit_Time__c', type: 'date' },
        { label: 'Total Hours', fieldName: 'Total_Hours__c' },
        {
            type: 'button',
            typeAttributes: {
                label: 'Exit',
                name: 'exit',
                variant: 'destructive'
            }
        }
    ];

    @wire(getStudents)
    wiredStudents({ data }) {
        if (data) {
            this.studentOptions = data.map(stu => ({
                label: stu.Name,
                value: stu.Id
            }));
        }
    }

    @wire(getLabs)
    wiredLabs({ data }) {
        if (data) {
            this.labOptions = data.map(lab => ({
                label: lab.Name,
                value: lab.Id
            }));
        }
    }

    @wire(getLogs)
    wiredLogResult(result) {
        this.wiredLogs = result;
        if (result.data) {
            this.logs = result.data.map(log => ({
                ...log,
                studentName: log.Student__r?.Name,
                labName: log.Laboratory__r?.Name
            }));
        }
    }

    handleStudentChange(event) {
        this.selectedStudent = event.detail.value;
    }

    handleLabChange(event) {
        this.selectedLab = event.detail.value;
    }

    async handleEntry() {
        try {
            await createEntry(this.selectedStudent, this.selectedLab);
            this.dispatchEvent(new ShowToastEvent({
                title: 'Success',
                message: 'Entry recorded',
                variant: 'success'
            }));
            await refreshApex(this.wiredLogs);
        } catch (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error',
                message: error?.body?.message || error.message,
                variant: 'error'
            }));
        }
    }

    async handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;
        if (actionName === 'exit') {
            try {
                await exitLab(row.Id);
                this.dispatchEvent(new ShowToastEvent({
                    title: 'Success',
                    message: 'Exit time recorded',
                    variant: 'success'
                }));
                await refreshApex(this.wiredLogs);
            } catch (error) {
                this.dispatchEvent(new ShowToastEvent({
                    title: 'Error',
                    message: error?.body?.message || error.message,
                    variant: 'error'
                }));
            }
        }
    }
}
