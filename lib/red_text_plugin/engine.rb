# frozen_string_literal: true

module ::RedTextPlugin
  class Engine < ::Rails::Engine
    engine_name RedTextPlugin::PLUGIN_NAME
    isolate_namespace RedTextPlugin
  end
end
