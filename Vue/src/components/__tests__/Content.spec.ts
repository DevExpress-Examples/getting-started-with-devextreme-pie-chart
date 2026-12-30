import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import Content from '../PieChartContent.vue';

HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

describe('Content', () => {
  it('renders properly', () => {
    const wrapper = mount(Content);
    expect(wrapper.find('.dxc-chart').exists()).toBe(true);
  });
});
