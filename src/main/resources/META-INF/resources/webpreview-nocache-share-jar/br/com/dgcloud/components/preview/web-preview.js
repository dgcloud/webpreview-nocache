(function()
{
   Alfresco.CustomWebPreview = function CustomWebPreview_constructor(htmlId){
      Alfresco.CustomWebPreview.superclass.constructor.call(this, htmlId);
      return this;
   };

   YAHOO.extend(Alfresco.CustomWebPreview, Alfresco.WebPreview, {


      /**
       * Override the getThumbnailUrl method to add a noCache parameter.
       *
       * @param thumbnail {String} The thumbnail definition name
       * @param fileSuffix {String} (Optional) I.e. ".png" if shall be inserted in the url to make certain flash
       *        plugins understand the mimetype of the thumbnail.
       * @return {String} The url to the thumbnail content.
       * @public
       */
      getThumbnailUrl: function WP_getThumbnailUrl(thumbnail, fileSuffix)
      {
         var proxy = window.location.protocol + "//" + window.location.host + Alfresco.constants.URL_CONTEXT + "proxy/" + this.options.proxy + "/",
            nodeRefAsLink = this.options.nodeRef.replace(":/", ""),
            noCache = "noCache=" + new Date().getTime(),
            force = "c=force";
         
         // DOES not use cache at all to avoid having the wrong preview
         // 
         // Check to see if last modification data is available for the thumbnail...
         // for (var i = 0; i < this.options.thumbnailModification.length; i++)
         // {
         //    if (this.options.thumbnailModification[i].indexOf(thumbnail) != -1)
         //    {
         //       var timestampPostfix = noCache;

         //       noCache = "lastModified=" + encodeURIComponent(this.options.thumbnailModification[i]);

         //       // MNT-9235: Avoiding loading content of thumbnail from the cache
         //       // if current node is updated without reloading of the page
         //       if (this.options.avoidCachedThumbnail)
         //       {
         //          noCache += "&" + timestampPostfix;

         //          // Resetting to 'false' since thumbnail will be eventually updated...
         //          this.options.avoidCachedThumbnail = false;
         //       }

         //       break;
         //    }
         // }
         return proxy + this.options.api + "/node/" + nodeRefAsLink + "/content/thumbnails/" + thumbnail + (fileSuffix ? "/suffix" + fileSuffix : "") + "?" + force + "&" + noCache
      },

   });
})();