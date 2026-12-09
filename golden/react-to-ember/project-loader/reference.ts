import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type Store from '@ember-data/store';
import { findRecord } from '@ember-data/json-api/request';

import Model, { attr } from '@ember-data/model';
import type { Type } from '@warp-drive/core-types/symbols';

class Project extends Model {
  @attr('string') declare title: string;
  declare [Type]: 'project';
}

// app/routes/project.ts; app/router.ts: this.route('project', { path: '/projects/:project_id' });
// app/templates/project.gts renders <h1>{{@model.title}}</h1>
export default class ProjectRoute extends Route {
  @service declare store: Store;

  override async model(params: { project_id: string }) {
    const { content } = await this.store.request(findRecord<Project>('project', params.project_id));
    return content.data;
  }
}
