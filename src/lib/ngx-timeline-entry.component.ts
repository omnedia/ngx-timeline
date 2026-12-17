import { Component, ContentChild, TemplateRef, ChangeDetectionStrategy } from "@angular/core";

@Component({
    selector: 'om-timeline-entry',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class NgxTimelineEntryComponent {
    @ContentChild('timelineTitle', {read: TemplateRef}) titleTpl!: TemplateRef<any>;
    @ContentChild('timelineContent', {read: TemplateRef}) contentTpl!: TemplateRef<any>;
}
