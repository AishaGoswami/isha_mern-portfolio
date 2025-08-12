import { useDisclosure } from '@mantine/hooks';
import { Drawer, Button } from '@mantine/core';

const SideBar=()=> {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <div>
      <Drawer opened={opened} onClose={close}  title="Authentication">
        {/* Drawer content */}
      </Drawer>

      <Button variant="default" onClick={open}>
        Open Drawer
      </Button>
    </div>
  );
}
export default SideBar;