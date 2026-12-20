import { useTranslation } from 'react-i18next';
import { useCurrentUser } from '@/react/hooks/useUser';

import { PageHeader } from '@@/PageHeader';

import { NewUserForm } from './NewUserForm/NewUserForm';
import { UsersDatatable } from './UsersDatatable/UsersDatatable';

export function ListView() {
  const { t } = useTranslation();
  const { isPureAdmin } = useCurrentUser();

  return (
    <>
      <PageHeader
        title={t('users.title')}
        breadcrumbs={t('users.breadcrumbs')}
        reload
      />

      {isPureAdmin && <NewUserForm />}

      <UsersDatatable />
    </>
  );
}
