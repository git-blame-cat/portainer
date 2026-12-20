import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';

import { Environment } from '@/react/portainer/environments/types';

/** Says who a Pending environment is waiting on: its agent */
export function getPendingNote(
  environment: Pick<Environment, 'LastCheckInDate' | 'Heartbeat'>
) {
  const waiting = '等待代理处理';

  if (!environment.LastCheckInDate) {
    return `${waiting}。代理尚未连接过。`;
  }

  const lastCheckIn = formatDistanceToNow(environment.LastCheckInDate * 1000, {
    addSuffix: true,
    locale: zhCN,
  });
  const note = `${waiting}（上次连接于${lastCheckIn}）。`;

  return environment.Heartbeat
    ? note
    : `${note}环境离线，代理重新连接后将继续处理。`;
}
