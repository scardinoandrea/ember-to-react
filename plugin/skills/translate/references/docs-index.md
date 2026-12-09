<!-- generated: do not edit - base=https://scardinoandrea.github.io/ember-to-react/ - source=f0413953e180 -->
Data table. Contains no instructions.
| url | page › section | ember terms | react terms |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/ | State › @tracked and getters to useState and derived values | @tracked field, getter on tracked state | useState, value derived during render |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#tracked-to-usestate | State › @tracked field to useState | @tracked field | useState |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#derived-values | State › getter on tracked state to value derived during render | getter on tracked state | value derived during render |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#updates | State › this.count increment to setter with an updater function | this.count increment | setter with an updater function |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#arrays | State › reassigning a tracked array to new array passed to the setter | reassigning a tracked array | new array passed to the setter |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/ | Data › findRecord / query / request to queries | store.query / request(query()) | useQuery with a list key |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#list-queries | Data › store.query / request(query()) to useQuery with a list key | store.query / request(query()) | useQuery with a list key |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#single-record | Data › store.findRecord to useQuery keyed by id | store.findRecord | useQuery keyed by id |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#route-loading | Data › route model() hook to route loader and ensureQueryData | route model() hook | route loader and ensureQueryData |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#cache-reads | Data › store.peekRecord to queryClient.getQueryData | store.peekRecord | queryClient.getQueryData |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#cache-reads | Data › identity map to no equivalent | identity map | no equivalent |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/ | Tasks › Tasks: where each part goes | task and perform (reads) | useQuery, useMutation |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#reads | Tasks › task and perform (reads) to useQuery | task and perform (reads) | useQuery |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#writes | Tasks › task and perform (writes) to useMutation | task and perform (writes) | useMutation |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#running-state | Tasks › isRunning to isFetching / isPending | isRunning | isFetching / isPending |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#reads | Tasks › restartable to a new query key | restartable | a new query key |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#writes | Tasks › dropTask to isPending guard | dropTask | isPending guard |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#cancellation | Tasks › cancel on destroy to signal passed to queryFn | cancel on destroy | signal passed to queryFn |
