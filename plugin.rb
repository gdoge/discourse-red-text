# frozen_string_literal: true

# name: discourse-red-text
# about: Highlights any mention of "AliExpress" in red across all posts and topics.
# meta_topic_id: TODO
# version: 1.0.0
# authors: TODO
# url: TODO
# required_version: 2.7.0

enabled_site_setting :red_text_enabled

module ::RedTextPlugin
  PLUGIN_NAME = "discourse-red-text"
end

require_relative "lib/red_text_plugin/engine"

after_initialize do
  # No server-side logic needed — highlighting is handled client-side.
end
