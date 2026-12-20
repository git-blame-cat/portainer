import { StackType } from '@/react/common/stacks/types';
import { useApiVersion } from '@/react/docker/proxy/queries/useVersion';
import { EnvironmentId } from '@/react/portainer/environments/types';

import { SwitchField } from '@@/form-components/SwitchField';
import { FormSection } from '@@/form-components/FormSection';

interface Props {
  stackType: StackType | undefined;
  checked: boolean;
  onChange: (value: boolean) => void;
  environmentId: EnvironmentId;
}

export function PruneField({
  stackType,
  checked,
  onChange,
  environmentId,
}: Props) {
  const apiVersion = useApiVersion(environmentId);

  if (
    (stackType !== StackType.DockerSwarm &&
      stackType !== StackType.DockerCompose) ||
    apiVersion < 1.27
  ) {
    return null;
  }

  return (
    <FormSection title="选项">
      <div className="form-group">
        <div className="col-sm-12">
          <SwitchField
            name="prune"
            checked={checked}
            tooltip="清理不再被引用的服务。"
            labelClass="col-sm-3 col-lg-2"
            label="清理服务"
            onChange={onChange}
            data-cy="stack-prune-services-switch"
          />
        </div>
      </div>
    </FormSection>
  );
}
